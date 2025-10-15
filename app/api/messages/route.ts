import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Path ke file messages.json di dalam folder public
const messagesFilePath = path.join(process.cwd(), 'public', 'data', 'messages.json');

// Fungsi untuk MEMBACA pesan (saat halaman dimuat)
export async function GET() {
    try {
        // Cek dulu apakah file ada
        if (!fs.existsSync(messagesFilePath)) {
            // Jika tidak ada, buat file kosong
            fs.writeFileSync(messagesFilePath, JSON.stringify([]));
            return NextResponse.json([]);
        }
        const fileContents = fs.readFileSync(messagesFilePath, 'utf8');
        const messages = JSON.parse(fileContents);
        return NextResponse.json(messages);
    } catch (error) {
        console.error("Gagal membaca file pesan:", error);
        // Jika terjadi error lain, kembalikan array kosong
        return NextResponse.json([]);
    }
}

// Fungsi untuk MENULIS pesan baru (saat form dikirim)
export async function POST(request: Request) {
    try {
        const { name, message } = await request.json();

        if (!name || !message) {
            return NextResponse.json({ error: 'Nama dan pesan wajib diisi' }, { status: 400 });
        }

        const newMessage = {
            name,
            message,
            timestamp: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        };

        let messages = [];
        try {
            // Cek apakah file ada sebelum membaca
             if (fs.existsSync(messagesFilePath)) {
                const fileContents = fs.readFileSync(messagesFilePath, 'utf8');
                // Hindari error jika file kosong
                if (fileContents) {
                    messages = JSON.parse(fileContents);
                }
            }
        } catch (error) {
            console.error("Gagal mem-parsing file messages.json yang ada:", error);
            // Lanjutkan dengan array kosong jika parsing gagal
        }

        messages.unshift(newMessage); // Tambah pesan baru di awal

        fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2));

        return NextResponse.json({ success: true, message: 'Pesan berhasil ditambahkan' });
    } catch (error) {
        console.error("Error di fungsi POST:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
} 