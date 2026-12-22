'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export function ServiceRequest({ messageUrl }: { messageUrl: string }) {
  const [type, setType] = useState('Filtre değişimi');
  const [model, setModel] = useState('');
  const [note, setNote] = useState('');
  const message = [
    'Merhaba Rio Plus, ' + type.toLocaleLowerCase('tr') + ' için servis talep ediyorum.',
    model.trim() && 'Cihazım ' + model.trim() + '.',
    note.trim(),
  ].filter(Boolean).join('\n');

  return <section id="talep" className="request-box" aria-labelledby="request-title">
    <h2 id="request-title">Servis talebi</h2>
    <p>Bilgileri doldurup WhatsApp’ta mesajı gönderin. Randevu saatini ekibimizle birlikte belirleyin.</p>
    <label>Hizmet
      <select value={type} onChange={event => setType(event.target.value)}>
        <option>Filtre değişimi</option>
        <option>Cihaz kurulumu</option>
        <option>Bakım ve kontrol</option>
        <option>Arıza tespiti</option>
      </select>
    </label>
    <label>Cihaz modeli (isteğe bağlı)
      <input value={model} onChange={event => setModel(event.target.value)} maxLength={80} placeholder="Marka ve model" />
    </label>
    <label>Ek bilgi (isteğe bağlı)
      <textarea value={note} onChange={event => setNote(event.target.value)} maxLength={400} rows={3}
        placeholder="Örneğin ilçeniz, uygun olduğunuz gün veya yaşadığınız sorun" />
    </label>
    <a className="action" target="_blank" rel="noopener noreferrer" href={messageUrl + encodeURIComponent(message)}>
      <MessageCircle size={19} />WhatsApp’ta devam et
    </a>
  </section>;
}
