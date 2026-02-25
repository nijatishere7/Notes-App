📝 Notes App — Keep Your Thoughts Organized
Bu layihə, istifadəçilərin gündəlik qeydlərini sürətli şəkildə yaratması, redaktə etməsi və silməsi üçün hazırlanmış müasir bir React tətbiqidir. Minimalist dizaynı və LocalStorage inteqrasiyası ilə qeydləriniz brauzeri bağlasanız belə təhlükəsiz qalır.

🚀 Özəlliklər
Qeyd Yarat: Yeni qeydlər əlavə edin (maksimum 200 simvol).

Redaktə Et: Mövcud qeydləri dərhal yeniləyin.

Sil: Lazımsız qeydləri bir kliklə təmizləyin.

Davamlılıq (Persistence): localStorage sayəsində məlumatlar yaddaşda saxlanılır.

Responsiv Dizayn: Mobil, planşet və masaüstü ekranlar üçün tam uyğunlaşdırılmış (Grid layout).

Real-vaxt Simvol Sayğacı: Yazarkən limitinizi izləyin.

🛠 Texnoloji Stack
React.js: Komponent əsaslı struktur və Hook-lar (useState, useEffect).

Tailwind CSS: Sürətli və modern stilizasiya.

React Icons: Vizual olaraq zəngin interfeys (FaSave, FaTrash, MdEdit, LuNotebookPen).

UUID: Hər bir qeyd üçün unikal identifikatorların yaradılması.

📂 Komponent Quruluşu
Layihə modul sisteminə əsaslanır:

Header: Tətbiqin başlığı və ikonası.

Notes: Əsas məntiq mərkəzi (State management & LocalStorage).

Note: Hər bir fərdi qeydin vizual görünüşü və idarəetmə düymələri.

CreateNote: Yeni qeyd daxil etmək və ya mövcud olanı redaktə etmək üçün istifadə olunan forma.