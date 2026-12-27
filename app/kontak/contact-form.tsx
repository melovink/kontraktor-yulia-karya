"use client";

import type { FormEvent } from "react";
import { Icon } from "../_components/icon";
import { whatsappBaseUrl, whatsappUrl } from "../_components/site-content";

export function ContactForm() {
  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem("nama") as HTMLInputElement;
    const message = form.elements.namedItem("text") as HTMLTextAreaElement;

    if (!name.value.trim()) {
      name.setCustomValidity("Masukkan nama Anda.");
      name.reportValidity();
      return;
    }

    if (!message.value.trim()) {
      message.setCustomValidity("Ceritakan kebutuhan proyek Anda.");
      message.reportValidity();
      return;
    }

    const text = `Halo CV Yulia Karya, saya ${name.value.trim()}. Saya ingin meminta RAB dan penawaran.\n\n${message.value.trim()}`;
    window.location.assign(whatsappUrl(text));
  }

  return (
    <form className="contact-form" action={whatsappBaseUrl} method="get" onSubmit={openWhatsApp} aria-labelledby="message-title">
      <h2 id="message-title">Kirim Pesan</h2>
      <label htmlFor="nama">Nama</label>
      <input id="nama" name="nama" autoComplete="name" required maxLength={100} onInput={(event) => event.currentTarget.setCustomValidity("")} />
      <label htmlFor="pesan">Rencana proyek Anda</label>
      <textarea id="pesan" name="text" rows={5} required maxLength={800} onInput={(event) => event.currentTarget.setCustomValidity("")} />
      <p>Anda dapat memeriksa pesan di WhatsApp sebelum mengirimnya.</p>
      <button type="submit" className="button button-accent">Lanjut ke WhatsApp <Icon name="arrow-up-right" size={18} /></button>
    </form>
  );
}
