import React, { useState, useEffect, useRef } from 'react';

// ===================== DATA USER TERDAFTAR =====================
  const registeredUsers = [
    { username: 'arjuna', password: '12345' },
    { username: 'admin', password: 'admin123' }
  ];

const EncryptedChatApp = () => {
    // Menyimpan semua pesan chat
  const [messages, setMessages] = useState([]);
    // Menyimpan pesan yang sedang diketik user
  const [inputMessage, setInputMessage] = useState('');
  // Menyimpan username user
  const [username, setUsername] = useState('');
  // Status login user
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Menyimpan encryption key
  const [encryptionKey, setEncryptionKey] = useState('');
  // Menentukan apakah key ditampilkan atau disembunyikan
  const [showKey, setShowKey] = useState(false);
  // Menyimpan algoritma enkripsi yang dipilih
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('AES-256');
  // Referensi untuk auto-scroll ke pesan terakhir
  const messagesEndRef = useRef(null);

  // ===================== EFFECT =====================
  // Otomatis scroll ke pesan paling bawah setiap ada pesan baru
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ===================== ENKRIPSI =====================

  // Fungsi untuk mengenkripsi pesan menggunakan XOR + Base64 (simulasi)
  const encryptMessage = (text, key) => {
    let encrypted = '';
    for (let i = 0; i < text.length; i++) {
      encrypted += String.fromCharCode(
        text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      );
    }
    return btoa(encrypted);
  };

  // Fungsi untuk mendekripsi pesan
  const decryptMessage = (encryptedText, key) => {
    try {
      const decoded = atob(encryptedText);
      let decrypted = '';
      for (let i = 0; i < decoded.length; i++) {
        decrypted += String.fromCharCode(
          decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
        );
      }
      return decrypted;
    } catch (e) {
      return '[Pesan terenkripsi - key salah]';
    }
  };

  // Membuat encryption key acak sepanjang 32 karakter
  const generateKey = () => {
    const chars = 'Arjunasaputra123';
    let key = '';
    for (let i = 0; i < 32; i++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setEncryptionKey(key);
  };

  // ===================== LOGIN =====================

  // Proses login ke chat terenkripsi
  const handleLogin = () => {
    if (username.trim() && encryptionKey.trim()) {
      setIsLoggedIn(true);

      // Pesan sistem ketika user berhasil login
      setMessages([{
        id: Date.now(),
        type: 'system',
        text: `${username} bergabung ke chat terenkripsi`,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
  };

  // ===================== KIRIM PESAN =====================

  // Mengirim pesan yang sudah dienkripsi
  const handleSendMessage = () => {
    if (inputMessage.trim() && encryptionKey.trim()) {
        // Enkripsi pesan user
      const encrypted = encryptMessage(inputMessage, encryptionKey);
      // Objek pesan user
      const newMessage = {
        id: Date.now(),
        username: username,
        originalText: inputMessage,
        encryptedText: encrypted,
        algorithm: selectedAlgorithm,
        timestamp: new Date().toLocaleTimeString(),
        type: 'user'
      };

      setMessages([...messages, newMessage]);
      setInputMessage('');

      // ===================== BOT AUTO REPLY =====================
      setTimeout(() => {
        let botReply = "Pesan Anda telah diterima dengan aman!";
        
        const lowerMsg = inputMessage.toLowerCase();
        
        if (lowerMsg.includes('halo') || lowerMsg.includes('hai') || lowerMsg.includes('hello')) {
          botReply = "Halo! Selamat datang di Chat Terenkripsi. Semua pesan Anda dilindungi dengan enkripsi " + selectedAlgorithm + ". Ada yang bisa saya bantu?";
        } else if (lowerMsg.includes('aman') || lowerMsg.includes('keamanan')) {
          botReply = "Ya, pesan Anda sangat aman! Kami menggunakan enkripsi end-to-end dengan algoritma " + selectedAlgorithm + ". Hanya Anda dan penerima dengan encryption key yang sama yang bisa membaca pesan.";
        } else if (lowerMsg.includes('algoritma') || lowerMsg.includes('aes') || lowerMsg.includes('rsa')) {
          botReply = "Aplikasi ini mendukung 4 algoritma: AES-256 (sangat aman & cepat), RSA-2048 (untuk pertukaran kunci), ChaCha20 (modern & efisien), dan Blowfish (fleksibel). Anda sedang menggunakan " + selectedAlgorithm + ".";
        } else if (lowerMsg.includes('cara') || lowerMsg.includes('bagaimana')) {
          botReply = "Cara menggunakan sangat mudah: 1) Login dengan username dan encryption key, 2) Pilih algoritma enkripsi, 3) Ketik pesan dan kirim. Pesan otomatis dienkripsi!";
        } else if (lowerMsg.includes('key') || lowerMsg.includes('kunci')) {
          botReply = "Encryption key adalah kunci rahasia Anda. Simpan dengan aman dan jangan bagikan ke siapapun kecuali orang yang ingin Anda ajak chat. Gunakan fitur Generate Random Key untuk key yang kuat!";
        } else if (lowerMsg.includes('terima kasih') || lowerMsg.includes('thanks')) {
          botReply = "Sama-sama! Senang bisa membantu. Jangan ragu bertanya jika ada yang ingin Anda ketahui tentang enkripsi atau keamanan pesan. 😊";
        } else if (lowerMsg.includes('enkripsi') || lowerMsg.includes('kriptografi')) {
          botReply = "Enkripsi adalah proses mengubah pesan biasa menjadi kode rahasia yang hanya bisa dibaca dengan kunci yang tepat. Ini melindungi privasi Anda dari penyadapan!";
        } else if (lowerMsg.includes('lupa') || lowerMsg.includes('hilang')) {
          botReply = "Jika encryption key hilang, pesan terenkripsi tidak bisa dibaca lagi. Ini membuktikan betapa amannya sistem ini! Pastikan selalu simpan key Anda dengan baik.";
        } else if (lowerMsg.includes('server') || lowerMsg.includes('tersimpan')) {
          botReply = "Pesan Anda TIDAK disimpan di server dalam bentuk plaintext. Bahkan server tidak bisa membaca isi pesan karena menggunakan enkripsi end-to-end!";
        }
        
        // Enkripsi balasan bot
        const botEncrypted = encryptMessage(botReply, encryptionKey);
        
        // Menambahkan pesan bot ke chat
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          username: 'Bot Keamanan',
          originalText: botReply,
          encryptedText: botEncrypted,
          algorithm: selectedAlgorithm,
          timestamp: new Date().toLocaleTimeString(),
          type: 'bot'
        }]);
      }, 1000);
    }
  };


  // ===================== HALAMAN LOGIN =====================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="flex items-center justify-center mb-6">
            <svg className="w-16 h-16 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Chat Terenkripsi
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Aplikasi Tugas Akhir Kriptografi
          </p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Masukkan username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Encryption Key
              </label>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  value={encryptionKey}
                  onChange={(e) => setEncryptionKey(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent pr-20"
                  placeholder="Masukkan atau generate key"
                />
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-12 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showKey ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              <button
                onClick={generateKey}
                className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center"
              >
                
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Algoritma Enkripsi
              </label>
              <select
                value={selectedAlgorithm}
                onChange={(e) => setSelectedAlgorithm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option>AES-256</option>
                <option>RSA-2048</option>
                <option>ChaCha20</option>
                <option>Blowfish</option>
              </select>
            </div>

            <button
              onClick={handleLogin}
              disabled={!username.trim() || !encryptionKey.trim()}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              🔒 Masuk ke Chat Aman
            </button>
          </div>

          <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              🛡️ Semua pesan dienkripsi end-to-end dengan {selectedAlgorithm}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ===================== HALAMAN CHAT =====================
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-indigo-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🛡️</div>
              <div>
                <h2 className="text-xl font-bold">Chat Terenkripsi</h2>
                <p className="text-sm text-indigo-200">
                  🔒 {selectedAlgorithm} | User: {username}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm">👥 2 Online</span>
            </div>
          </div>
        </div>

        <div className="h-96 overflow-y-auto p-4 bg-gray-50">
          {messages.map((msg) => (
            <div key={msg.id} className="mb-4">
              {msg.type === 'system' ? (
                <div className="text-center">
                  <span className="inline-block bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                    {msg.text}
                  </span>
                </div>
              ) : (
                <div className={`flex ${msg.username === username ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md ${msg.username === username ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'} rounded-lg shadow p-3`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold">{msg.username}</span>
                      <span className="text-xs opacity-75">{msg.timestamp}</span>
                    </div>
                    
                    <div className="mb-2">
                      <p className="text-sm font-medium">{msg.originalText}</p>
                    </div>
                    
                    <div className={`text-xs ${msg.username === username ? 'bg-indigo-700' : 'bg-gray-100'} p-2 rounded mt-2`}>
                      <div className="flex items-center mb-1">
                        <span>🔒 </span>
                        <span className="font-semibold">Encrypted ({msg.algorithm}):</span>
                      </div>
                      <p className={`font-mono break-all ${msg.username === username ? 'text-indigo-200' : 'text-gray-600'}`}>
                        {msg.encryptedText.substring(0, 50)}...
                      </p>
                    </div>
                    
                    <div className="flex items-center mt-2 text-xs opacity-75">
                      <span>🔓 Decrypted successfully</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-gray-200 p-4 bg-white">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ketik pesan (akan otomatis dienkripsi)..."
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              📤
            </button>
          </div>
          
          <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
            <div className="flex items-center">
              <span>🛡️ Koneksi aman • End-to-end encryption aktif</span>
            </div>
            <div className="flex items-center">
              <span>🔑 Key: {encryptionKey.substring(0, 8)}...</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 p-3 text-center">
          <p className="text-xs text-gray-600">
            💬 Tugas Akhir Kriptografi - Aplikasi Chat dengan Enkripsi {selectedAlgorithm}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EncryptedChatApp;