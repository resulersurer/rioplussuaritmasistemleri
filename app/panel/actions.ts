'use server';

import { redirect } from 'next/navigation';
import { logIn, logOut, requireAdmin } from '../../lib/auth';
import { db, todayInTurkey } from '../../lib/db';

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < '1900-01-01' || value > todayInTurkey()) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validId(id: string) {
  return /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id);
}

export async function signIn(data: FormData) {
  const password = data.get('password');
  if (typeof password !== 'string' || !(await logIn(password))) redirect('/panel?durum=giris');
  redirect('/panel');
}

export async function signOut() {
  await logOut();
  redirect('/panel');
}

export async function saveCustomer(data: FormData) {
  await requireAdmin();
  const id = field(data, 'id');
  const name = field(data, 'name');
  const phone = field(data, 'phone');
  const device = field(data, 'device');
  const address = field(data, 'address');
  const installed = field(data, 'installed_on');
  if (!name || name.length > 120 || !phone || phone.length > 40 || !device ||
      device.length > 120 || address.length > 500 || (id ? !validId(id) : !validDate(installed))) {
    redirect(id && validId(id) ? `/panel?musteri=${id}&durum=gecersiz` : '/panel?durum=gecersiz#kayit');
  }

  const sql = db();
  if (id) {
    await sql`UPDATE customers SET name = ${name}, phone = ${phone}, address = ${address}, device = ${device} WHERE id = ${id}`;
    redirect(`/panel?musteri=${id}&durum=kaydedildi`);
  }
  const [customer] = await sql`
    INSERT INTO customers (name, phone, address, device, installed_on)
    VALUES (${name}, ${phone}, ${address}, ${device}, ${installed}::date)
    RETURNING id
  `;
  redirect(`/panel?musteri=${customer.id}&durum=kaydedildi`);
}

export async function recordChange(data: FormData) {
  await requireAdmin();
  const id = field(data, 'id');
  const date = field(data, 'changed_on');
  if (!validId(id)) redirect('/panel');
  const target = `/panel?musteri=${id}`;
  if (!validDate(date)) redirect(`${target}&durum=tarih`);

  const sql = db();
  const result = await sql`
    WITH updated AS (
      UPDATE customers SET last_service_on = ${date}::date
      WHERE id = ${id} AND installed_on <= ${date}::date
        AND (last_service_on IS NULL OR last_service_on < ${date}::date)
      RETURNING id
    )
    INSERT INTO filter_changes (customer_id, changed_on)
    SELECT id, ${date}::date FROM updated
    RETURNING customer_id
  `;
  redirect(`${target}&durum=${result.length ? 'bakim' : 'tarih'}`);
}
