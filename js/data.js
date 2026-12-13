const DATA = {
  name: "Andi Muhammad Zaki Robbani",
  nick: "Zaki",
  photo: "zaki",
  roles: ["Project Manager","2D & 3D Game Artist","Illustrator","Animator","Video Editor","Ketua Komunitas MAGER"],
  bio: "Saya adalah seorang Project Manager, 2D & 3D Game Artist, Illustrator, dan Animator yang berpengalaman menangani project kreatif dan teknologi, termasuk project VR Kasir. Saya juga aktif membangun komunitas sebagai Ketua MAGER (Makassar Game Developer).",
  bio2: "Melalui pengalaman sebagai Project Manager dan kreator visual, saya terbiasa mengelola project, berkolaborasi dalam tim, mengembangkan solusi kreatif, serta berkontribusi dalam komunitas untuk menghasilkan karya dan project yang berdampak.",
  stats: [[1,"Project VR"],[4,"Pengalaman Organisasi & Kerja"],[1,"Juara 1 Kompetisi"],[5,"Software Dikuasai"]],
  education: { school:"Universitas Dipa Makassar", major:"Rekayasa Perangkat Lunak", year:"2022 – 2026", logo:"l_dipa" },
  achievements: [{ icon:"🏆", title:"Juara 1 — Kategori Aplikasi Game Mobile", place:"DipaInnovationFest Competition", date:"Mei 2025", img:"trophy" }],
  skills: ["Illustrator","3D Modeling","Video Editor","2D Art","Project Manager (PM)","Public Speaking"],
  tools: [],
  experience: [
    { date:"Apr 2026 – Mei 2026", title:"Video Editor", place:"Musti Musik", logo:"l_musti", desc:"Mengedit konten YouTube & TikTok permainan piano." },
    { date:"Jul 2025 – Okt 2025", title:"Anggota Divisi Publikasi & Dokumentasi", place:"PMM (Pemberdayaan Masyarakat oleh Mahasiswa)", logo:"l_pmm", desc:"" },
    { date:"Sekarang", title:"Ketua Komunitas", place:"MAGER (Makassar Game Developer)", logo:"l_mager", desc:"Memimpin komunitas, mengoordinasikan kegiatan, serta mendorong kolaborasi dan pengembangan ekosistem game developer." },
    { date:"Project Experience", title:"Project Manager", place:"Ave Ludum Studio", logo:"l_ave_ludum", desc:"Mengelola project VR Kasir di Ave Ludum Studio, mulai dari koordinasi tim, pembagian tugas, pemantauan progres, hingga memastikan kebutuhan project berjalan sesuai target." },
    { date:"Agu 2024 – Nov 2024", title:"2D & 3D Artist & Illustrator (Internship)", place:"PT. MSV Studio Yogyakarta", logo:"l_msv", desc:"" }],
  projects: [ // cat = kategori filter (bebas, otomatis dibuat)
    { cat:"Animasi", icon:"🦋", img:"", gallery:["a1","a2"], title:"2D Animator", tools:"Animasi 2D", desc:"Pengembangan dan penganimasian elemen visual dinamis: karakter hewan serta efek alami seperti air, asap, dan api, dengan prinsip animasi yang tepat untuk gerakan halus dan realistis." },
    { cat:"Animasi", icon:"🐰", img:"", gallery:["b1","b2","b3"], title:"3D Animator", tools:"Maya · Rigging", desc:"Animasi karakter 3D mencakup facial expression, walking cycle, dan bouncing ball menggunakan rigging serta prinsip timing, spacing, dan weight." },
    { cat:"Video", icon:"🎹", img:"", gallery:["v0","v1","v2","v3"], title:"Video Editor — Musti Musik", tools:"CapCut", desc:"Editing konten YouTube dan TikTok bertema piano: penyusunan visual, sinkronisasi audio, dan elemen pendukung yang memperhatikan ritme musik dan estetika visual." },
    { cat:"Game", icon:"🫧", img:"", gallery:["g1","g2"], title:"Bubble Maze (Skripsi)", tools:"Game 3D · UI · Environment", desc:"Game 3D edukasi matematika untuk Sekolah Dasar bertema underwater. Kontribusi: visual environment, desain UI, dan animasi interaktif untuk pengalaman belajar yang menarik dan imersif." },
    { cat:"Project Management", icon:"🥽", img:"vr_kasir", gallery:["vr_kasir"], title:"VR Kasir", tools:"Project Management · VR", desc:"Project VR Kasir yang saya handle sebagai Project Manager, dengan fokus pada koordinasi tim, pembagian tugas, pemantauan progres, dan pengelolaan kebutuhan project dari proses pengembangan hingga penyelesaian." }],
  contact: [ ["📞","Telepon / WhatsApp","0895360896290","tel:0895360896290"], ["✉️","Email","zakirobbani2809@gmail.com","mailto:zakirobbani2809@gmail.com"], ["📸","Instagram","@zr.gamedev","https://instagram.com/zr.gamedev"], ["💼","LinkedIn","Andi Muhammad Zaki Robbani","https://www.linkedin.com/in/andi-muhammad-zaki-robbani-963954347/"] ]
};
/* ---- Redesign additions (konten lama di atas tidak diubah) ---- */
DATA.identity="Game Developer | Frontend Developer | Logo Designer | Content Creator";
DATA.heroRoles=["Game Developer","Frontend Developer","Logo Designer","Content Creator",...DATA.roles];
DATA.tools=[["Adobe Illustrator","t_ai"],["Adobe Photoshop",""],["Figma",""],["CapCut","t_cc"],["Unity",""],["Blender","t_bl"],["Maya","t_maya"],["After Effects","t_ae"]];
DATA.projects.unshift({cat:"Game",featured:true,icon:"🏮",img:"last_lantern",gallery:["last_lantern"],title:"Last Lantern",tools:"Unity · Windows PC",
 meta:["Ave Ludum Studio","Scream Jam 2026","3D Horror / Adventure","Unity","Windows PC"],
 link:"https://thelegokid4455.itch.io/last-lantern",
 desc:"Last Lantern is a short atmospheric horror game developed by Ave Ludum Studio for Scream Jam 2026. Players take the role of a lighthouse technician assigned to repair a broken lighthouse. Collect fuses to restore the generator, gather oil to keep the lantern running, and survive the wandering ghost of the past.",
 features:["First-person horror experience","Lighthouse exploration","Generator repair mechanics","Fuse collection","Lantern oil management","Atmospheric horror environment","Monster avoidance and survival"]});

/* ---- ZR / FIELD NOTES positioning ---- */
DATA.identity="Game Producer | Game Development Project Manager | Production Planning & Art Coordination";
DATA.heroRoles=["Game Producer","Game Development Project Manager","Production Planning & Art Coordination"];
DATA.tagline="MAKING GAMES. DOCUMENTING THE PROCESS.";
DATA.bio="I help turn creative game ideas into structured production through planning, documentation, team coordination, and clear delivery workflows. Based in Makassar, Indonesia. Building game projects, documenting production, and growing my 3D art practice.";
DATA.bio2="Saya menyusun scope, timeline, dan dokumentasi, lalu mengoordinasikan programmer dan artist sampai output siap dikirim. MAGER (Makassar Game Developer) adalah pengalaman kepemimpinan komunitas yang mendukung, bukan identitas utama portfolio ini.";
DATA.roles=["Game Producer","Game Development Project Manager"];
DATA.stats=[[5,"Pengalaman kerja & organisasi"],[1,"Juara 1 Kompetisi"],[4,"Case notes"]];
DATA.skills=["GDD","Scope & Features","Timeline & Milestones","RAB & Proposal","Task Allocation","Progress Reporting","Art-Output Evaluation","Revision & Change Management","Client Communication","Presentation & Pitching","Public Speaking","Unity","Blender (learning)","Maya","Illustrator","CapCut"];
DATA.skillGroups=[["Production",["GDD","Scope & Features","Timeline & Milestones","RAB & Proposal","Task Allocation","Progress Reporting","Revision & Change Management"]],["Communication",["Client Communication","Presentation & Pitching","Public Speaking","Art-Output Evaluation"]],["Game Development & Creative Tools",["Unity","Blender (learning)","Maya","Illustrator","CapCut"]]];
DATA.capabilities=[["Game Production","Deliverables: GDD, scope & feature list, production plan.","Menyusun dan merawat GDD serta menentukan scope/fitur project."],["Project Planning","Deliverables: timeline & milestones, RAB/proposal, change log.","Rencana kerja, anggaran, dan pengelolaan revisi / change request."],["Team & Art Coordination","Deliverables: task allocation, art-output evaluation.","Membagi tugas ke programmer & artist, memantau progres, mengevaluasi hasil art."],["Documentation & Stakeholder Communication","Deliverables: progress reports, presentations, client updates.","Laporan progres, presentasi, dan komunikasi dengan klien / stakeholder."]];
DATA.cases=[
{t:"VR Kasir",ctx:"Project VR di Ave Ludum Studio.",st:"Status detail: to confirm",role:"Project Manager",act:"Koordinasi tim, pembagian tugas, pemantauan progres, pengelolaan kebutuhan project.",ev:"Screenshot project (lihat Archive).",out:"to confirm — hasil akhir belum diverifikasi.",ls:"to confirm",cr:"Ave Ludum Studio"},
{t:"THE LEGEND OF TOAKALA",ctx:"Game petualangan/puzzle 3D Android bertema budaya & edukasi.",st:"In development. Info terakhir yang diketahui: Level 1 & 2 selesai, Level 3 dikembangkan. Belum dirilis. [to confirm: status terkini]",role:"to confirm",act:"to confirm — peran individu menunggu konfirmasi.",ev:"to confirm (GDD / build / progress report)",out:"Belum selesai / belum diluncurkan.",ls:"to confirm",cr:"Ave Ludum Studio (to confirm)"},
{t:"Pilah Bumi – Pulau Sanane",ctx:"Game Android Unity 3D, eksplorasi & pemilahan sampah orang pertama.",st:"to confirm",role:"to confirm",act:"Deskripsi dibuat berfokus pada project sampai bukti kontribusi tersedia.",ev:"to confirm",out:"to confirm",ls:"to confirm",cr:"to confirm"},
{t:"Last Lantern",ctx:"Game horor 3D orang pertama bergaya stylized untuk Scream Jam 2026, dibuat oleh Ave Ludum Studio (konteks tim).",st:"Game jam entry; tersedia di itch.io.",role:"Kontribusi individu: to confirm",act:"to confirm — dipisahkan dari kerja tim studio.",ev:"Halaman itch.io & screenshot (lihat Archive).",out:"Game jam submission.",ls:"to confirm",cr:"Ave Ludum Studio"}];
DATA.lab="Blender adalah jalur belajar & pembangunan portfolio yang sedang berjalan, bukan klaim keahlian tingkat ahli.";
DATA.experience=[DATA.experience[3],DATA.experience[4],DATA.experience[0],DATA.experience[2],DATA.experience[1]];
DATA.experience[0].desc="Koordinasi timeline, RAB/proposal, pembagian tugas ke programmer & artist, pemantauan progres, komunikasi dengan klien/stakeholder, evaluasi hasil art, scope/fitur, revisi/change request, laporan & presentasi, serta kerja dengan GDD.";
DATA.experience[2].title="Video Editor";
/* ---- LPDP sign-language animation case study ---- */

/* ---- Expanded archive metadata and verified experience/case-note records ---- */
DATA.experience = [
 {id:"ave-ludum",date:"2026",title:"Project Manager",place:"Ave Ludum",logo:"l_ave_ludum",desc:"Mengelola scope dan timeline proyek, menyiapkan dokumentasi, mengoordinasikan programmer dan artist, memantau progres serta revisi, dan berkomunikasi dengan klien.",responsibilities:["Project scope and timeline planning","Task coordination for programmers and artists","Project documentation and progress monitoring","Revision tracking and client communication"],skills:["Game Production","Project Management","Team Coordination"]},
 {id:"mager",date:"2026 – Sekarang",title:"Ketua Komunitas",place:"MAGER – Makassar Game Developer",logo:"l_mager",desc:"Mengoordinasikan kegiatan komunitas, mengelola divisi, mendukung jejaring game developer, serta mendorong kegiatan edukatif dan kolaboratif.",responsibilities:["Coordinating community activities","Managing community divisions","Supporting game developer networking","Organizing educational and collaborative activities"],skills:["Community Leadership","Communication","Event Coordination"]},
 {id:"universitas-dipa",date:"2026",title:"Dosen Praktisi",place:"Universitas Dipa Makassar",logo:"l_dipa",desc:"Mengajar mata kuliah Pemodelan & Objek Animasi dengan fokus pada pembelajaran Blender, pemodelan 3D, dan alur kerja animasi.",responsibilities:["Teaching Blender fundamentals and 3D modeling","Preparing visual learning materials","Guiding students through animation and 3D workflows"],skills:["Blender","3D Modeling","Teaching"]},
 {id:"musti-musik",date:"Mei – Juni 2026",title:"Video Editor",place:"Musti Musik",logo:"l_musti",desc:"Mengedit konten edukasi piano untuk YouTube dan TikTok, termasuk konten video berdurasi pendek.",responsibilities:["Editing educational piano content","Preparing YouTube and TikTok videos","Supporting short-form educational content"],skills:["Video Editing","Content Production"]},
 {id:"msv-studio",date:"Agustus – Desember 2024",title:"Animation Intern",place:"PT MSV Studio – Yogyakarta",logo:"l_msv",desc:"Mengikuti kegiatan produksi animasi dan mempelajari alur kerja produksi di lingkungan studio profesional.",responsibilities:["Participating in animation production activities","Building practical experience in animation workflows","Learning production processes in a professional studio"],skills:["Animation","Production Workflow"]}
];
DATA.experience.sort((a,b)=>({ "2026":0,"2026 – Sekarang":0,"Mei – Juni 2026":1,"Agustus – Desember 2024":2 }[a.date]??3)-({ "2026":0,"2026 – Sekarang":0,"Mei – Juni 2026":1,"Agustus – Desember 2024":2 }[b.date]??3));
DATA.cases = [
 {id:"sign-language-refinement",projectTitle:"3D Sign Language Animation – VR Project",projectId:"sign-language-vr",t:"Refining Motion-Captured Sign Language Animation",ctx:"Kontribusi animasi karakter 3D untuk konten bahasa isyarat dalam proyek terkait VR yang didukung LPDP.",challenge:"Menjaga posisi tangan dan jari, memperbaiki mesh intersection, dan meningkatkan konsistensi gerak pada 75 klip animasi.",role:"3D Animation Artist",process:["Memproses animasi karakter hasil motion capture menggunakan DeepMotion Studio.","Meninjau dan menyempurnakan hasil animasi di Blender.","Menyesuaikan posisi tangan dan jari serta memperbaiki mesh intersection.","Merapikan kualitas gerak karakter pada klip-klip animasi."],decisions:"Fokus penyempurnaan dilakukan pada bagian tangan, jari, dan pertemuan mesh yang terlihat bermasalah.",tools:["DeepMotion Studio","Blender"],lessons:"Pemeriksaan detail anatomi dan mesh perlu dilakukan berulang pada setiap klip; konsistensi kualitas penting ketika menangani banyak klip.",status:"Published case study"},
 {id:"game-production-workflow",projectTitle:"Game Production Workflow",projectId:"toakala",t:"Managing Scope and Production Workflow in Game Development",ctx:"Pengalaman pengelolaan proyek game melalui perencanaan scope, timeline, dokumentasi, dan koordinasi tim.",challenge:"Menjaga pekerjaan tim tetap terarah melalui pembagian tugas, pemantauan progres, dan pengelolaan revisi.",role:"Project Manager – Ave Ludum",process:["Menyusun dan merawat dokumentasi kebutuhan proyek.","Memecah pekerjaan menjadi tugas yang dapat ditindaklanjuti.","Mengoordinasikan programmer dan artist.","Memantau progres serta mencatat revisi dan perubahan kebutuhan."],decisions:"Menggunakan scope, timeline, pembagian tugas, dan dokumentasi progres sebagai acuan koordinasi.",tools:["Project documentation","GDD","Timeline and task tracking"],lessons:"Scope yang jelas dan dokumentasi yang terjaga membantu tim memahami prioritas dan perubahan pekerjaan.",status:"Experience-based note; project-specific details may vary"},
 {id:"blender-learning",projectTitle:"Blender Learning Practice",projectId:"3d-animation-learning",t:"Learning 3D Animation Through Blender",ctx:"Proses pengembangan keterampilan Blender dan 3D sebagai bagian dari praktik belajar dan pembangunan portfolio.",challenge:"Memahami hubungan antara modeling, material, texture, lighting, dan animation workflow.",role:"3D Generalist Artist – developing skills",process:["Mempelajari dasar modeling dan pengaturan objek.","Mengeksplorasi material, texture, dan texture coordinates.","Mempelajari lighting dan prinsip penyajian visual.","Menerapkan pembelajaran melalui latihan dan materi praktik."],decisions:"Memposisikan Blender sebagai area pengembangan keterampilan, bukan mengklaim tingkat keahlian ahli.",tools:["Blender"],lessons:"Latihan bertahap dan dokumentasi proses membantu menunjukkan perkembangan keterampilan secara jujur.",status:"Ongoing learning note"}
];
const projectAdditions = [
 {id:"toakala",cat:"Game",icon:"🐒",title:"THE LEGEND OF TOAKALA",tools:"Unity · Android · 3D",year:"2026",role:"Game Project Management / Development",status:"In Development",desc:"Game petualangan puzzle 3D Android yang mengangkat cerita rakyat Toakala dari Maros untuk tujuan edukasi dan pelestarian budaya. Informasi terakhir: Level 1 dan 2 selesai; Level 3 masih dikembangkan.",descId:"Game petualangan puzzle 3D Android yang mengangkat cerita rakyat Toakala dari Maros untuk edukasi dan pelestarian budaya. Status terakhir yang tercatat: Level 1 dan 2 selesai; Level 3 masih dikembangkan.",projectContext:"Folklore-inspired educational game",projectScope:"Android · 3D puzzle adventure",contributions:["Project coordination and production documentation (individual scope should be confirmed before publishing detailed claims)."]},
 {id:"pilah-bumi",cat:"Game",icon:"♻️",title:"Pilah Bumi – Pulau Sanane",tools:"Unity · Android · 3D",year:"2026",role:"Project contribution details to confirm",status:"Status to Confirm",desc:"Game edukasi first-person semi-open di Pulau Sanane dengan aktivitas eksplorasi, pengumpulan, pemilahan, dan pengelolaan sampah.",descId:"Game edukasi first-person semi-open di Pulau Sanane dengan aktivitas eksplorasi, pengumpulan, pemilahan, dan pengelolaan sampah.",projectContext:"Environmental education game",projectScope:"Android · First-person · Low-poly",contributions:[]},
 {id:"kai-concept",cat:"Game",icon:"🏜️",title:"KAI – Sci-Fi Desert Game Concept",tools:"Game Design · Worldbuilding",year:"Concept",role:"Concept Development",status:"Concept",desc:"Konsep game sci-fi berlatar gurun dengan eksplorasi semi-open-world, kendaraan/alat bantu, dan konflik dengan korporasi. Ditampilkan sebagai konsep, bukan game yang telah selesai.",descId:"Konsep game sci-fi berlatar gurun dengan eksplorasi semi-open-world, kendaraan/alat bantu, dan konflik dengan korporasi. Ditampilkan sebagai konsep, bukan game yang telah selesai."},
 {id:"cafe-management",cat:"Web Development",icon:"☕",title:"Cafe Management System",tools:"Web Development · Supabase",year:"2026",role:"Personal Project Development",status:"Prototype / Testing",desc:"Sistem manajemen kafe berbasis web untuk operasional kasir, transaksi, stok bahan, pengeluaran, laporan, dan penutupan kas. Status produksi dan kesiapan operasional tetap perlu verifikasi akhir.",descId:"Sistem manajemen kafe berbasis web untuk operasional kasir, transaksi, stok bahan, pengeluaran, laporan, dan penutupan kas. Status produksi dan kesiapan operasional tetap perlu verifikasi akhir."}
];
DATA.projects.forEach((p,i)=>{p.id=p.id||("legacy-project-"+i);p.year=p.year||"Year to confirm";p.role=p.role||"Role to confirm";p.status=p.status||"Details to confirm";});
DATA.projects.push(...projectAdditions);

DATA.projects.push({
  cat:"Animasi",
  icon:"🤟",
  img:"assets/projects/sign-language-thumbnail.webp",
  title:"3D Sign Language Animation – VR Project",
  tools:"DeepMotion Studio · Blender",
  desc:"Contributed as a 3D Animation Artist to an LPDP-supported VR-related project focused on sign language animation content. The work involved refining motion-captured character animations using DeepMotion Studio and Blender, with particular attention to hand and finger positioning, mesh intersections, and overall animation quality across 75 different animation clips.",
  projectContext:"LPDP – Indonesian Government-Supported Project",
  projectType:"3D Character Animation",
  projectScope:"75 Different Animation Clips",
  role:"3D Animation Artist",
  contentType:"Sign Language Content",
  video:"assets/projects/sign-language-preview.mp4",
  videoAvailable:true,
  poster:"assets/projects/sign-language-thumbnail.webp",
  animationProcess:[
    "Processed motion-captured character animation using DeepMotion Studio.",
    "Reviewed and refined animation results in Blender.",
    "Adjusted hand and finger positioning and corrected mesh intersections.",
    "Refined character movement quality across the animation clips."
  ],
  technicalChallenges:[
    "Maintaining accurate hand and finger placement during character movement.",
    "Correcting mesh intersections and unwanted penetration.",
    "Improving motion consistency and visual quality across 75 separate clips."
  ],
  contributions:[
    "Refined motion-captured character animations.",
    "Corrected hand and finger positioning.",
    "Fixed mesh intersections and animation artifacts.",
    "Improved character movement quality.",
    "Worked across 75 different animation clips using DeepMotion Studio and Blender."
  ],
  galleryPaths:[],
  plannedAssets:[
    "assets/projects/sign-language-preview.mp4",
    "assets/projects/sign-language-thumbnail.webp",
    "assets/projects/sign-language-vr/workflow-01.webp",
    "assets/projects/sign-language-vr/workflow-02.webp",
    "assets/projects/sign-language-vr/final-render.webp"
  ]
});


DATA.projects.forEach((p,i)=>{p.id=p.id||(p.title==="3D Sign Language Animation – VR Project"?"sign-language-vr":"legacy-project-"+i);});
const signProject=DATA.projects.find(p=>p.id==="sign-language-vr");
if(signProject){signProject.year="2026";signProject.role="3D Animation Artist";signProject.status="Completed";signProject.descId="Berkontribusi sebagai 3D Animation Artist pada konten animasi bahasa isyarat untuk proyek terkait VR yang didukung LPDP. Pekerjaan mencakup penyempurnaan animasi karakter hasil motion capture menggunakan DeepMotion Studio dan Blender, dengan perhatian pada posisi tangan dan jari, mesh intersection, serta kualitas gerak pada 75 klip animasi.";}


/* Localized editorial fields; original Indonesian wording retained in *Id fields. */
DATA.experience.forEach(e=>{
 if(e.id==="mager"){e.title="Community Leader";e.titleId="Ketua Komunitas";e.desc="Coordinating community activities, managing divisions, supporting game developer networking, and organizing educational and collaborative initiatives.";e.descId="Mengoordinasikan kegiatan komunitas, mengelola divisi, mendukung jejaring game developer, serta mendorong kegiatan edukatif dan kolaboratif.";}
 if(e.id==="universitas-dipa"){e.title="Practical Lecturer";e.titleId="Dosen Praktisi";e.desc="Teaching the Modeling & Animation Objects course, with a focus on Blender, 3D modeling, and animation workflows.";e.descId="Mengajar mata kuliah Pemodelan & Objek Animasi dengan fokus pada pembelajaran Blender, pemodelan 3D, dan alur kerja animasi.";}
 if(e.id==="musti-musik"){e.desc="Editing educational piano content for YouTube and TikTok, including short-form videos.";e.descId="Mengedit konten edukasi piano untuk YouTube dan TikTok, termasuk konten video berdurasi pendek.";}
 if(e.id==="msv-studio"){e.desc="Participated in animation production activities and learned production workflows in a professional studio environment.";e.descId="Mengikuti kegiatan produksi animasi dan mempelajari alur kerja produksi di lingkungan studio profesional.";}
 if(e.id==="ave-ludum"){e.desc="Managing project scope and timelines, preparing documentation, coordinating programmers and artists, monitoring progress and revisions, and communicating with clients.";e.descId="Mengelola scope dan timeline proyek, menyiapkan dokumentasi, mengoordinasikan programmer dan artist, memantau progres serta revisi, dan berkomunikasi dengan klien.";}
});
DATA.cases.forEach(c=>{
 c.ctxId=c.ctx;c.challengeId=c.challenge;c.decisionsId=c.decisions;c.lessonsId=c.lessons;
});
const caseEn={
 "sign-language-refinement":["Contributed 3D character animation for sign-language content in an LPDP-supported VR-related project.","Maintaining hand and finger placement, correcting mesh intersections, and improving motion consistency across 75 animation clips.","The refinement focused on hands, fingers, and visible mesh intersections.","Repeated checks of anatomy and mesh intersections are important across individual clips; consistent quality matters when handling a large set of animations."],
 "game-production-workflow":["Project management experience through scope planning, timelines, documentation, and team coordination.","Keeping team work aligned through task allocation, progress monitoring, and revision management.","Scope, timeline, task allocation, and progress documentation were used as coordination references.","Clear scope and maintained documentation help teams understand priorities and changes."],
 "blender-learning":["An ongoing effort to develop Blender and 3D skills as part of learning and portfolio building.","Understanding the relationship between modeling, materials, textures, lighting, and animation workflows.","Blender is positioned as an active skill-development area, not an expert-level claim.","Structured practice and process documentation help communicate skill development honestly."]
};
DATA.cases.forEach(c=>{const v=caseEn[c.id];if(v){[c.ctx,c.challenge,c.decisions,c.lessons]=v;}});
const toakala=DATA.projects.find(p=>p.id==="toakala");
if(toakala){toakala.role="Project Manager";toakala.status="In Development (last reported)";toakala.desc="An Android 3D puzzle-adventure game inspired by the Toakala folklore of Maros, created for cultural education and preservation. Last reported progress: Levels 1 and 2 completed; Level 3 in development.";toakala.descId="Game petualangan puzzle 3D Android yang mengangkat cerita rakyat Toakala dari Maros untuk edukasi dan pelestarian budaya. Status terakhir yang tercatat: Level 1 dan 2 selesai; Level 3 masih dikembangkan.";}
const pilah=DATA.projects.find(p=>p.id==="pilah-bumi");if(pilah){pilah.role="";pilah.status="";pilah.desc="A first-person, semi-open educational game set on Pulau Sanane, focused on exploration, collecting, sorting, and waste management.";pilah.descId="Game edukasi first-person semi-open di Pulau Sanane dengan aktivitas eksplorasi, pengumpulan, pemilahan, dan pengelolaan sampah.";}
const kai=DATA.projects.find(p=>p.id==="kai-concept");if(kai){kai.desc="A sci-fi desert game concept featuring semi-open-world exploration, a companion/support loop, and conflict with a corporation. Presented as a concept, not a completed game.";kai.descId=kai.desc;}
const cafe=DATA.projects.find(p=>p.id==="cafe-management");if(cafe){cafe.desc="A web-based cafe management system concept and prototype covering cashier operations, transactions, ingredient stock, expenses, reports, and cash closing. Production readiness still requires final operational verification.";cafe.descId="Sistem manajemen kafe berbasis web untuk operasional kasir, transaksi, stok bahan, pengeluaran, laporan, dan penutupan kas. Kesiapan produksi masih memerlukan verifikasi operasional akhir.";}
const blenderCase=DATA.cases.find(c=>c.id==="blender-learning");if(blenderCase)blenderCase.projectId="legacy-project-2";
DATA.projects.forEach(p=>{if(p.year==="Year to confirm")p.year="";if(p.role==="Role to confirm")p.role="";if(p.status==="Details to confirm")p.status="";});


DATA.bio2En="I prepare scopes, timelines, and project documentation, then coordinate programmers and artists toward clear deliverables. MAGER is a community leadership experience that complements—not defines—this personal portfolio.";
DATA.projects.forEach(p=>{
 if(p.title==="2D Animator"){p.descId=p.desc;p.desc="Developing and animating dynamic visual elements, including animal characters and natural effects such as water, smoke, and fire, with attention to smooth and believable motion.";}
 if(p.title==="3D Animator"){p.descId=p.desc;p.desc="3D character animation studies covering facial expressions, walking cycles, and bouncing-ball motion, using rigging and timing, spacing, and weight principles.";}
 if(p.title==="Video Editor — Musti Musik"){p.descId=p.desc;p.desc="Editing piano-focused YouTube and TikTok content through visual arrangement, audio synchronization, and supporting elements shaped around musical rhythm.";}
 if(p.title==="Bubble Maze (Skripsi)"){p.descId=p.desc;p.desc="An underwater-themed 3D educational mathematics game for elementary school students, featuring environment visuals, UI design, and interactive animation.";}
 if(p.title==="VR Kasir"){p.descId=p.desc;p.desc="A VR cashier project where the listed contribution focuses on project coordination, task allocation, progress monitoring, and managing project requirements.";}
});

const IMG_EXT={"last_lantern":"jpg","vr_kasir": "jpg", "trophy": "jpg", "l_dipa": "jpg", "l_msv": "jpg", "l_mager": "jpg", "l_pmm": "jpg", "l_musti": "jpg", "t_ai": "jpg", "t_ae": "jpg", "t_bl": "jpg", "t_maya": "jpg", "t_cc": "jpg", "a1": "jpg", "a2": "jpg", "b1": "jpg", "b2": "jpg", "b3": "jpg", "v0": "jpg", "v1": "jpg", "v2": "jpg", "v3": "jpg", "g1": "jpg", "g2": "jpg", "zaki": "jpg", "l_ave_ludum": "png"};
