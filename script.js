/* ==========================================================================
   PORTFOLIO DATA & BILINGUAL CONTENT (VI / EN)
   Bạn có thể dễ dàng gắn link YouTube / Vimeo / MP4 thực tế vào `videoUrl`
   hoặc thay ảnh mới vào thư mục `assets/` để cập nhật Video & Photo Portfolio.
   ========================================================================== */

const PORTFOLIO_DATA = {
  videos: [
    {
      id: "phong-thu",
      category: "narrative",
      year: "2023 – 2024",
      duration: "Short Film",
      thumb: "assets/video-phong-thu.svg",
      videoUrl: "", // Ví dụ: "https://www.youtube.com/embed/VIDEO_ID" hoặc "assets/phong-thu.mp4"
      tools: ["Kịch bản", "Quay phim", "Dựng phim", "CapCut"],
      vi: {
        org: "FYU Production Gen 8 · Đoàn FTU",
        title: 'Phim ngắn "Phong thư màu nắng"',
        role: "Vai trò: Xây dựng kịch bản, Quay phim & Dựng phim",
        desc: "Dự án phim ngắn sinh viên thuộc FYU Production Gen 8. Tham gia xuyên suốt từ khâu phát triển ý tưởng kịch bản, ghi hình hiện trường đến dựng nhịp phim và hoàn thiện màu sắc."
      },
      en: {
        org: "FYU Production Gen 8 · FTU Youth Union",
        title: 'Short Film "Phong thư màu nắng"',
        role: "Role: Scriptwriting, Cinematography & Editing",
        desc: "Student short-film production under FYU Production Gen 8. Contributed across script development, on-set filming, pacing, and final cut editing."
      }
    },
    {
      id: "ngoai-thuong-doi-cho",
      category: "narrative",
      year: "2023 – 2024",
      duration: "Music Video",
      thumb: "assets/video-mv-ftu.svg",
      videoUrl: "",
      tools: ["Kịch bản", "Hậu kỳ", "Color Grading"],
      vi: {
        org: "FYU Production Gen 8 · Đoàn FTU",
        title: 'MV "Ngoại thương đợi chờ"',
        role: "Vai trò: Thực hiện kịch bản & Hậu kỳ",
        desc: "Sản phẩm âm nhạc mang màu sắc thanh xuân Ngoại thương. Phụ trách xây dựng tuyến truyện hình ảnh theo giai điệu và thực hiện dựng hậu kỳ đồng bộ cảm xúc."
      },
      en: {
        org: "FYU Production Gen 8 · FTU Youth Union",
        title: 'Music Video "Ngoại thương đợi chờ"',
        role: "Role: Scriptwriting & Post-Production",
        desc: "A campus music video capturing FTU youth spirit. Developed the visual narrative structure and executed post-production editing and color harmony."
      }
    },
    {
      id: "olympia-media",
      category: "media",
      year: "1/2026 – 7/2026",
      duration: "Campaign Reel",
      thumb: "assets/video-olympia.svg",
      videoUrl: "",
      tools: ["Quay & Dựng", "CapCut", "Marketing"],
      vi: {
        org: "Trường phổ thông Liên cấp Olympia",
        title: "Video Truyền thông & Chiến dịch Tuyển sinh",
        role: "Vai trò: Thực tập sinh Truyền thông (Quay, chụp & dựng video)",
        desc: "Phối hợp chặt chẽ cùng bộ phận Marketing sản xuất chuỗi video truyền thông phục vụ các chiến dịch tuyển sinh, sự kiện và hoạt động học đường của nhà trường."
      },
      en: {
        org: "The Olympia Schools",
        title: "Admissions & Campus Media Video Series",
        role: "Role: Communications Intern (Filming & Editing)",
        desc: "Collaborated with the Marketing department to film and edit multimedia video assets for school admissions campaigns, events, and student life highlights."
      }
    },
    {
      id: "olympia-events-recap",
      category: "media",
      year: "2026",
      duration: "Event Recap",
      thumb: "assets/photo-olympia-event.jpg",
      videoUrl: "",
      tools: ["Máy ảnh", "Dựng nhịp", "Event Coverage"],
      vi: {
        org: "Trường phổ thông Liên cấp Olympia",
        title: "Event Recap — Hoạt động & Sự kiện Nhà trường",
        role: "Vai trò: Hỗ trợ triển khai truyền thông & Ghi hình sự kiện",
        desc: "Ghi lại những khoảnh khắc nổi bật tại các sự kiện nhà trường, phối hợp đa bộ phận để bàn giao sản phẩm video recap đúng tiến độ và giữ vững hình ảnh thương hiệu."
      },
      en: {
        org: "The Olympia Schools",
        title: "School Events & Activities Recap",
        role: "Role: Event Media Coverage & Editing",
        desc: "Captured key moments across campus events and coordinated across teams to deliver polished recap videos on tight deadlines."
      }
    }
  ],

  photos: [
    {
      id: "olympia-stage",
      category: "event",
      src: "preview rgb.png",
      specs: "Event Documentary · Lightroom",
      vi: {
        catLabel: "Sự kiện & Giáo dục",
        title: "abcd",
        caption: "Tư liệu nhiếp ảnh sự kiện phục vụ truyền thông fanpage và chiến dịch tại Trường phổ thông Liên cấp Olympia."
      },
      en: {
        catLabel: "Events & Education",
        title: "abcd",
        caption: "Editorial event documentation produced for fanpage storytelling and campaigns at The Olympia Schools."
      }
    },
    {
      id: "fyu-doan-tu",
      category: "design",
      src: "assets/photo-doan-tu.jpg",
      specs: "Tập huấn FYU 2024 · Adobe Ai & Lr",
      vi: {
        catLabel: "Nhận diện & Ngoại khóa",
        title: 'Tập huấn FYU 2024 "Đoàn tụ"',
        caption: "Thiết kế bộ nhận diện chương trình, áo đồng phục Ban Tư tưởng - Văn hóa và lưu giữ khoảnh khắc gắn kết của 200+ thành viên."
      },
      en: {
        catLabel: "Identity & Youth Union",
        title: 'FYU Retreat 2024 "Đoàn tụ"',
        caption: "Program visual identity, committee uniform design, and candid documentation for 200+ FTU Youth Union members."
      }
    },
    {
      id: "hanoi-ftu-campus",
      category: "lifestyle",
      src: "assets/photo-hanoi-campus.jpg",
      specs: "Campus Storytelling · Mirrorless & Lr",
      vi: {
        catLabel: "Đời sống & Campus",
        title: 'Góc nhìn Ngoại thương & "Chuyện nhà FYU"',
        caption: "Chuỗi hình ảnh và ấn phẩm truyền thông cho fanpage Chuyện nhà FYU (2.4K+ người theo dõi), kết hợp ánh sáng tự nhiên và hậu kỳ Lightroom."
      },
      en: {
        catLabel: "Lifestyle & Campus",
        title: 'FTU Campus & "Chuyện nhà FYU"',
        caption: "Visual storytelling and editorial content series for Chuyện nhà FYU fanpage (2.4K+ followers), graded in Adobe Lightroom."
      }
    },
    {
      id: "olympia-publications",
      category: "design",
      src: "assets/video-olympia.svg",
      specs: "Ấn phẩm Truyền thông · Canva & Ai",
      vi: {
        catLabel: "Ấn phẩm & Nhận diện",
        title: "Bộ Ấn phẩm Chiến dịch Tuyển sinh",
        caption: "Thiết kế poster, social frame và ấn phẩm truyền thông đồng bộ thông điệp thương hiệu giáo dục."
      },
      en: {
        catLabel: "Design & Identity",
        title: "Admissions Campaign Visual Kit",
        caption: "Designed key visuals, social frames, and promotional assets aligned with school brand guidelines."
      }
    },
    {
      id: "phong-thu-stills",
      category: "design",
      src: "assets/video-phong-thu.svg",
      specs: "Film Still & Moodboard · FYU Gen 8",
      vi: {
        catLabel: "Phim trường",
        title: 'Bối cảnh & Ánh sáng "Phong thư màu nắng"',
        caption: "Định hướng bảng màu ấm áp, hoài niệm cho dự án phim ngắn của FYU Production Gen 8."
      },
      en: {
        catLabel: "Film Set",
        title: '"Phong thư màu nắng" Visual Moodboard',
        caption: "Warm, nostalgic golden-hour visual direction created for the FYU Production Gen 8 short film."
      }
    },
    {
      id: "mv-backstage",
      category: "lifestyle",
      src: "assets/video-mv-ftu.svg",
      specs: "Evening Tone · MV Post-Production",
      vi: {
        catLabel: "Đời sống & Phim trường",
        title: 'Không gian Đêm nhạc "Ngoại thương đợi chờ"',
        caption: "Thử nghiệm ánh sáng và sắc độ trầm ấm trong khâu tiền kỳ kịch bản và hậu kỳ MV."
      },
      en: {
        catLabel: "Lifestyle & Set",
        title: '"Ngoại thương đợi chờ" Evening Tone',
        caption: "Atmospheric twilight palette and visual pacing developed during scriptwriting and MV post-production."
      }
    }
  ]
};

/* ==========================================================================
   TRANSLATIONS (VI / EN)
   ========================================================================== */
const I18N = {
  vi: {
    "nav.about": "Về bản thân",
    "nav.experience": "Kinh nghiệm",
    "nav.activities": "Ngoại khóa",
    "nav.videos": "Video Portfolio",
    "nav.photos": "Photo Portfolio",
    "nav.contact": "Liên hệ",
    "hero.badge": "TTS Media · FTU Hà Nội",
    "hero.availability": "Truyền thông & Sản xuất Đa phương tiện",
    "hero.bio": "Sinh viên Trường Đại học Ngoại thương, đam mê truyền thông và sản xuất nội dung đa phương tiện. Có kinh nghiệm thực hiện nội dung truyền thông, chụp ảnh, quay dựng video và thiết kế ấn phẩm trong môi trường giáo dục. Luôn chủ động, sáng tạo và chú trọng tính thẩm mỹ cũng như hiệu quả truyền tải của mỗi sản phẩm.",
    "hero.viewPortfolio": "Khám phá Portfolio",
    "hero.downloadCv": "Xem CV (PDF)",
    "hero.stat1": "Kinh tế Quốc tế · 2023–Nay",
    "hero.stat2": 'Fanpage "Chuyện nhà FYU"',
    "hero.stat3": "Truyền thông nội bộ Đoàn FTU",
    "common.present": "Nay",
    "common.copy": "Sao chép",
    "common.copied": "Đã sao chép!",
    "about.eduTitle": "Học vấn",
    "about.ftu": "Trường Đại học Ngoại thương (FTU Hà Nội)",
    "about.ftuMajor": "Chuyên ngành Kinh tế Quốc tế",
    "about.highschool": "Trường THPT Chuyên Lê Quý Đôn",
    "about.highschoolLoc": "Tỉnh Điện Biên",
    "about.skillsTitle": "Kỹ năng",
    "about.skill1": "Biên tập nội dung truyền thông",
    "about.skill2": "Thiết kế ấn phẩm",
    "about.skill3": "Sử dụng máy ảnh",
    "about.skill4": "Kỹ năng quay – dựng phim",
    "about.skill5": "Làm việc nhóm, quản lý thời gian, tổ chức sự kiện",
    "about.toolsLabel": "Công cụ sử dụng",
    "about.contactTitle": "Liên hệ",
    "about.contactIntro": "Sẵn sàng kết nối cho các cơ hội thực tập truyền thông, sản xuất video và nhiếp ảnh sự kiện.",
    "about.phoneLabel": "Điện thoại",
    "about.locationLabel": "Khu vực",
    "about.locationVal": "Đống Đa - Hà Nội",
    "exp.kicker": "WORK EXPERIENCE",
    "exp.title": "Kinh nghiệm làm việc",
    "exp.subtitle": "Thực tiễn triển khai nội dung đa phương tiện, thiết kế ấn phẩm và truyền thông sự kiện trong môi trường giáo dục.",
    "exp.org": "Trường phổ thông Liên cấp Olympia",
    "exp.role": "Thực tập sinh truyền thông",
    "exp.tag1": "Social Content",
    "exp.tag2": "Thiết kế ấn phẩm",
    "exp.tag3": "Quay & Dựng Video",
    "exp.tag4": "Sự kiện",
    "exp.respHeading": "Nhiệm vụ & Đóng góp chính",
    "exp.b1": "Sáng tạo nội dung và biên tập bài viết cho fanpage Facebook, đảm bảo thống nhất thông điệp và hình ảnh thương hiệu.",
    "exp.b2": "Thiết kế ấn phẩm truyền thông phục vụ các chiến dịch tuyển sinh, sự kiện và hoạt động của nhà trường.",
    "exp.b3": "Quay, chụp và dựng video truyền thông, phối hợp với bộ phận Marketing để sản xuất nội dung đa phương tiện.",
    "exp.b4": "Hỗ trợ triển khai truyền thông cho các sự kiện của trường, phối hợp với nhiều bộ phận để hoàn thành sản phẩm đúng tiến độ.",
    "act.kicker": "EXTRACURRICULAR ACTIVITIES",
    "act.title": "Hoạt động ngoại khóa",
    "act.subtitle": "Hành trình sáng tạo nội dung, xây dựng nhận diện và sản xuất phim – MV cùng Đoàn Thanh niên Trường Đại học Ngoại thương.",
    "act.org": "Đoàn Thanh niên Trường Đại học Ngoại thương",
    "act.role1Badge": "Truyền thông & Thiết kế",
    "act.role1": "Thành viên Ban Tư tưởng - Văn hóa",
    "act.r1b1": "Phụ trách truyền thông nội bộ cho hơn 200 thành viên của tổ chức.",
    "act.r1b2": 'Lên ý tưởng và biên tập nội dung cho fanpage "Chuyện nhà FYU" (2.4K+ người theo dõi).',
    "act.r1b3": 'Thiết kế bộ nhận diện chương trình Tập huấn FYU 2024 "Đoàn tụ" và áo đồng phục của Ban.',
    "act.role2Badge": "Sản xuất Phim & MV",
    "act.r2b1": 'Tham gia xây dựng kịch bản, quay và dựng phim cho dự án phim ngắn "Phong thư màu nắng".',
    "act.r2b2": 'Thực hiện kịch bản và hậu kỳ MV "Ngoại thương đợi chờ".',
    "filter.all": "Tất cả",
    "vid.title": "Sản phẩm Video & Phim ngắn",
    "vid.subtitle": "Các dự án xây dựng kịch bản, quay phim, dựng phim và hậu kỳ trong môi trường sinh viên & giáo dục.",
    "vid.filterNarrative": "Phim ngắn & MV",
    "vid.filterMedia": "Truyền thông giáo dục",
    "vid.watchBtn": "Xem chi tiết",
    "vid.placeholderNote": "Bản xem trước giao diện — Gắn link YouTube hoặc file .mp4 vào `PORTFOLIO_DATA.videos` trong script.js để phát video trực tiếp.",
    "pho.title": "Nhiếp ảnh & Ấn phẩm Thị giác",
    "pho.subtitle": "Tư liệu sự kiện, chân dung học đường, bộ nhận diện chương trình và góc nhìn đời thường qua ống kính máy ảnh.",
    "pho.filterEvent": "Sự kiện & Giáo dục",
    "pho.filterDesign": "Nhận diện & Phim trường",
    "pho.filterLife": "Đời sống & Campus",
    "footer.meta": "Sinh viên Kinh tế Quốc tế · Đại học Ngoại thương Hà Nội"
  },
  en: {
    "nav.about": "About Me",
    "nav.experience": "Experience",
    "nav.activities": "Extracurricular",
    "nav.videos": "Video Portfolio",
    "nav.photos": "Photo Portfolio",
    "nav.contact": "Contact",
    "hero.badge": "Media Intern · FTU Hanoi",
    "hero.availability": "Communications & Multimedia Production",
    "hero.bio": "Student at Foreign Trade University (FTU Hanoi) passionate about communications and multimedia content production. Experienced in copywriting, photography, video shooting & editing, and graphic design within educational environments. Proactive, creative, and committed to both visual aesthetics and message impact.",
    "hero.viewPortfolio": "Explore Portfolio",
    "hero.downloadCv": "View CV (PDF)",
    "hero.stat1": "International Economics · 2023–Present",
    "hero.stat2": '"Chuyện nhà FYU" Fanpage',
    "hero.stat3": "FTU Youth Union Internal Comms",
    "common.present": "Present",
    "common.copy": "Copy",
    "common.copied": "Copied!",
    "about.eduTitle": "Education",
    "about.ftu": "Foreign Trade University (FTU Hanoi)",
    "about.ftuMajor": "Major in International Economics",
    "about.highschool": "Le Quy Don High School for the Gifted",
    "about.highschoolLoc": "Dien Bien Province",
    "about.skillsTitle": "Skills",
    "about.skill1": "Media content writing & editing",
    "about.skill2": "Graphic & publication design",
    "about.skill3": "Camera operation & photography",
    "about.skill4": "Video filming & post-production editing",
    "about.skill5": "Teamwork, time management & event organization",
    "about.toolsLabel": "Software & Tools",
    "about.contactTitle": "Contact",
    "about.contactIntro": "Open to media internships, video production collaborations, and event photography.",
    "about.phoneLabel": "Phone",
    "about.locationLabel": "Location",
    "about.locationVal": "Dong Da, Hanoi",
    "exp.kicker": "WORK EXPERIENCE",
    "exp.title": "Experience",
    "exp.subtitle": "Hands-on multimedia content creation, design, and event communications in an educational setting.",
    "exp.org": "The Olympia Schools",
    "exp.role": "Communications Intern",
    "exp.tag1": "Social Content",
    "exp.tag2": "Graphic Design",
    "exp.tag3": "Video Production",
    "exp.tag4": "Events",
    "exp.respHeading": "Key Responsibilities",
    "exp.b1": "Created and edited Facebook fanpage content while maintaining consistent brand messaging and visual identity.",
    "exp.b2": "Designed promotional publications for school admissions campaigns, events, and campus activities.",
    "exp.b3": "Shot, photographed, and edited promotional videos in collaboration with the Marketing team.",
    "exp.b4": "Supported event media rollouts and coordinated across departments to deliver assets on schedule.",
    "act.kicker": "EXTRACURRICULAR ACTIVITIES",
    "act.title": "Extracurricular Activities",
    "act.subtitle": "Content creation, visual branding, and short-film / music-video production with the FTU Youth Union.",
    "act.org": "FTU Youth Union (Đoàn Thanh niên ĐH Ngoại thương)",
    "act.role1Badge": "Media & Visual Design",
    "act.role1": "Member, Ideology & Culture Committee",
    "act.r1b1": "Managed internal communications for 200+ organization members.",
    "act.r1b2": 'Ideated and edited content for the "Chuyện nhà FYU" fanpage (2.4K+ followers).',
    "act.r1b3": 'Designed the visual identity for FYU Retreat 2024 "Đoàn tụ" and committee uniforms.',
    "act.role2Badge": "Film & MV Production",
    "act.r2b1": 'Co-wrote script, filmed, and edited the short film project "Phong thư màu nắng".',
    "act.r2b2": 'Wrote the script and handled post-production for the music video "Ngoại thương đợi chờ".',
    "filter.all": "All",
    "vid.title": "Video & Short Film Portfolio",
    "vid.subtitle": "Selected works in scriptwriting, cinematography, video editing, and post-production.",
    "vid.filterNarrative": "Short Films & MV",
    "vid.filterMedia": "Educational Media",
    "vid.watchBtn": "View Project",
    "vid.placeholderNote": "Showcase preview — Add a YouTube embed URL or local .mp4 path in `PORTFOLIO_DATA.videos` inside script.js to play directly.",
    "pho.title": "Photo Portfolio & Visuals",
    "pho.subtitle": "Event coverage, campus life, program branding, and editorial photography.",
    "pho.filterEvent": "Events & Education",
    "pho.filterDesign": "Branding & Film Set",
    "pho.filterLife": "Campus & Lifestyle",
    "footer.meta": "International Economics Student · Foreign Trade University Hanoi"
  }
};

/* ==========================================================================
   STATE & DOM ELEMENTS
   ========================================================================== */
let currentLang = "vi";
let currentVideoFilter = "all";
let currentPhotoFilter = "all";
let currentLightboxIndex = 0;
let filteredPhotos = [...PORTFOLIO_DATA.photos];

const videoGrid = document.getElementById("videoGrid");
const photoGrid = document.getElementById("photoGrid");
const videoModal = document.getElementById("videoModal");
const photoModal = document.getElementById("photoModal");
const toastEl = document.getElementById("toast");

/* ==========================================================================
   RENDER FUNCTIONS
   ========================================================================== */
function renderVideos() {
  const items = currentVideoFilter === "all"
    ? PORTFOLIO_DATA.videos
    : PORTFOLIO_DATA.videos.filter((v) => v.category === currentVideoFilter);

  const watchText = I18N[currentLang]["vid.watchBtn"];

  videoGrid.innerHTML = items.map((v) => {
    const copy = v[currentLang];
    const toolsHtml = v.tools.map((t) => `<span class="tool-mini">${t}</span>`).join("");
    return `
      <article class="video-card" data-id="${v.id}">
        <div class="video-thumb-wrap" role="button" tabindex="0" aria-label="${copy.title}">
          <img src="${v.thumb}" alt="${copy.title}" class="video-thumb-img" loading="lazy" />
          <div class="video-overlay">
            <span class="play-circle" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </div>
          <span class="video-duration">${v.duration}</span>
        </div>
        <div class="video-card-body">
          <div class="video-meta-top">
            <span class="video-org">${copy.org}</span>
            <span class="video-year">${v.year}</span>
          </div>
          <h3 class="video-title">${copy.title}</h3>
          <p class="video-role">${copy.role}</p>
          <p class="video-desc">${copy.desc}</p>
          <div class="video-card-footer">
            <div class="video-tools">${toolsHtml}</div>
            <button type="button" class="btn btn-sm btn-outline open-video-btn">${watchText}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  videoGrid.querySelectorAll(".video-card").forEach((card) => {
    const id = card.dataset.id;
    const trigger = () => openVideoModal(id);
    card.querySelector(".video-thumb-wrap").addEventListener("click", trigger);
    card.querySelector(".video-thumb-wrap").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger();
      }
    });
    card.querySelector(".open-video-btn").addEventListener("click", trigger);
  });
}

function renderPhotos() {
  filteredPhotos = currentPhotoFilter === "all"
    ? [...PORTFOLIO_DATA.photos]
    : PORTFOLIO_DATA.photos.filter((p) => p.category === currentPhotoFilter);

  photoGrid.innerHTML = filteredPhotos.map((p, idx) => {
    const copy = p[currentLang];
    return `
      <article class="photo-card" data-index="${idx}" tabindex="0" role="button" aria-label="${copy.title}">
        <div class="photo-media">
          <img src="${p.src}" alt="${copy.title}" loading="lazy" />
          <span class="photo-zoom-hint" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </span>
        </div>
        <div class="photo-info">
          <span class="photo-cat">${copy.catLabel}</span>
          <h3 class="photo-title">${copy.title}</h3>
          <p class="photo-caption">${copy.caption}</p>
        </div>
      </article>
    `;
  }).join("");

  photoGrid.querySelectorAll(".photo-card").forEach((card) => {
    const open = () => openPhotoModal(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/* ==========================================================================
   MODALS
   ========================================================================== */
function openVideoModal(id) {
  const item = PORTFOLIO_DATA.videos.find((v) => v.id === id);
  if (!item) return;

  const copy = item[currentLang];
  const stage = document.getElementById("videoStage");

  if (item.videoUrl && (item.videoUrl.includes("youtube.com") || item.videoUrl.includes("vimeo.com"))) {
    stage.innerHTML = `<iframe src="${item.videoUrl}" title="${copy.title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  } else if (item.videoUrl) {
    stage.innerHTML = `<video src="${item.videoUrl}" controls autoplay playsinline></video>`;
  } else {
    stage.innerHTML = `
      <img src="${item.thumb}" alt="${copy.title}" />
      <div class="video-placeholder-banner">
        <p>${I18N[currentLang]["vid.placeholderNote"]}</p>
      </div>
    `;
  }

  document.getElementById("videoModalOrg").textContent = copy.org;
  document.getElementById("videoModalYear").textContent = `${item.duration} · ${item.year}`;
  document.getElementById("videoModalTitle").textContent = copy.title;
  document.getElementById("videoModalRole").textContent = copy.role;
  document.getElementById("videoModalDesc").textContent = copy.desc;
  document.getElementById("videoModalTools").innerHTML = item.tools
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");

  videoModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  videoModal.hidden = true;
  document.getElementById("videoStage").innerHTML = "";
  document.body.style.overflow = "";
}

function openPhotoModal(index) {
  if (!filteredPhotos.length) return;
  currentLightboxIndex = (index + filteredPhotos.length) % filteredPhotos.length;
  const item = filteredPhotos[currentLightboxIndex];
  const copy = item[currentLang];

  const img = document.getElementById("photoModalImg");
  img.src = item.src;
  img.alt = copy.title;

  document.getElementById("photoModalCat").textContent = copy.catLabel;
  document.getElementById("photoModalSpecs").textContent = item.specs;
  document.getElementById("photoModalTitle").textContent = copy.title;
  document.getElementById("photoModalDesc").textContent = copy.caption;

  photoModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePhotoModal() {
  photoModal.hidden = true;
  document.body.style.overflow = "";
}

/* ==========================================================================
   LANGUAGE SWITCHER
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const text = I18N[lang][key];
    if (text) el.textContent = text;
  });

  document.querySelectorAll(".lang-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.lang === lang);
  });

  renderVideos();
  renderPhotos();
}

/* ==========================================================================
   HELPERS & EVENT LISTENERS
   ========================================================================== */
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function init() {
  renderVideos();
  renderPhotos();

  // Language toggle
  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "vi" ? "en" : "vi");
  });

  // Video filters
  document.getElementById("videoFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentVideoFilter = btn.dataset.filter;
    document.querySelectorAll("#videoFilters .filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderVideos();
  });

  // Photo filters
  document.getElementById("photoFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentPhotoFilter = btn.dataset.filter;
    document.querySelectorAll("#photoFilters .filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderPhotos();
  });

  // Quick links from Extracurricular section directly into Video Modal
  document.querySelectorAll(".inline-project-link[data-video-id]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("videos").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => openVideoModal(link.dataset.videoId), 260);
    });
  });

  // Copy contact details
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${I18N[currentLang]["common.copied"]} (${value})`);
      } catch {
        showToast(value);
      }
    });
  });

  // Modal closers & lightbox navigation
  document.getElementById("closeVideoModal").addEventListener("click", closeVideoModal);
  document.getElementById("closePhotoModal").addEventListener("click", closePhotoModal);
  document.getElementById("prevPhotoBtn").addEventListener("click", () => openPhotoModal(currentLightboxIndex - 1));
  document.getElementById("nextPhotoBtn").addEventListener("click", () => openPhotoModal(currentLightboxIndex + 1));

  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideoModal();
  });
  photoModal.addEventListener("click", (e) => {
    if (e.target === photoModal) closePhotoModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!videoModal.hidden) closeVideoModal();
      if (!photoModal.hidden) closePhotoModal();
    } else if (!photoModal.hidden) {
      if (e.key === "ArrowLeft") openPhotoModal(currentLightboxIndex - 1);
      if (e.key === "ArrowRight") openPhotoModal(currentLightboxIndex + 1);
    }
  });

  // Mobile drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });
  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll progress & active nav highlight
  const sections = document.querySelectorAll("main > section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const progressBar = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";

    let activeId = sections[0]?.id;
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 150) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === activeId);
    });
  }, { passive: true });

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add("visible"), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", init);
