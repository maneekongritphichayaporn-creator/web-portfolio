const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

const languageToggle = document.createElement("button");
languageToggle.type = "button";
languageToggle.className = "language-toggle";
languageToggle.setAttribute("role", "switch");
languageToggle.setAttribute("aria-label", "Switch language");
languageToggle.innerHTML = '<span>TH</span><span class="language-separator">/</span><span>EN</span>';

const sharedTranslations = new Map([
  ["ผลงาน", "Projects"],
  ["รายละเอียด", "Overview"],
  ["การพัฒนา", "Development"],
  ["กิจกรรม", "Activities"],
  ["ภาพรวมโครงการ", "Project Overview"],
  ["แรงบันดาลใจ", "Inspiration"],
  ["สิ่งที่นำเสนอ", "What I Presented"],
  ["สถานการณ์จำลอง", "Interactive Scenarios"],
  ["ความท้าทายและสิ่งที่ได้ทำสำเร็จ", "Challenges & Achievements"],
  ["เทคโนโลยีและหัวข้อ", "Technology & Topics"],
  ["เกียรติบัตร", "Certificate"],
  ["กลับไปหน้าผลงาน", "Back to Projects"],
  ["กลับไปหน้าผลงาน ↑", "Back to Projects ↑"],
  ["ทดลองเว็บไซต์", "Visit Website"],
  ["ดู Source Code", "View Source Code"],
  ["ลิงก์โครงการ", "Project Links"],
  ["เมนูหน้านี้", "Page navigation"],
  ["เมนูหลัก", "Main navigation"],
  ["หน้าแรก", "Home"],
  ["สร้างจริงแล้ว", "Built"],
  ["แบบร่างเท่านั้น", "Design only"],
  ["แบบร่าง · Sketch", "Design · Sketch"],
  ["ภาพสถานที่จริง · As-built", "Completed · As-built"],
  ["ดูรายละเอียดโครงการ", "View Project Details"],
  ["ดูรายละเอียดกิจกรรม", "View Activity Details"],
  ["ดูรายละเอียดการแข่งขัน", "View Competition Details"],
  ["อ่านสรุปการอบรม", "Read Training Summary"],
  ["เปิด Repository", "Open Repository"],
  ["ดู repositories ทั้งหมด ↗", "View all repositories ↗"],
  ["งานออกแบบหน้าจอ", "Interface Design"],
  ["งานออกแบบพื้นที่", "Spatial Design"],
  ["ตัวอย่างหน้าจอและแนวคิดการออกแบบผลิตภัณฑ์ดิจิทัล", "Interface examples and digital product design concepts"],
  ["จากภาพจำลองแนวคิดไปจนถึงภาพสถานที่จริง", "From design concepts to completed spaces"],
  ["รวมงานออกแบบบ้านและพื้นที่ใช้งานด้วย SketchUp เพื่อมองเห็นรูปทรง วัสดุ และการจัดวางองค์ประกอบก่อนลงมือทำ ภาพในหมวด Sketch คือแบบจำลองที่ออกแบบไว้ ส่วน As-built คือภาพถ่ายของงานที่สร้างจริงแล้ว หากไม่มีภาพ As-built จะแสดงเฉพาะแบบร่าง เพราะยังไม่มีภาพยืนยันการก่อสร้าง", "A collection of home and space designs created with SketchUp to explore form, materials, and layout before construction. Sketch images show design concepts; As-built images document completed work. Where no As-built photos are available, only the design concept is shown."],
  ["พื้นที่เรียนรู้และแลกเปลี่ยนเรื่องการศึกษาไทย ที่รวบรวมประเด็นซับซ้อนให้อ่านเข้าใจง่าย พร้อมสถานการณ์จำลองให้ผู้ใช้เลือกเส้นทางและคำตอบด้วยตัวเอง", "A learning and discussion space about Thai education that makes complex topics easier to understand and includes interactive scenarios where users choose their own paths and responses."],
  ["การศึกษาไทยและการเรียนรู้แบบโต้ตอบ", "Thai education and interactive learning"],
  ["Future Education เป็นเว็บไซต์ภาษาไทยที่นำเสนอปัญหา ข่าว และกรณีศึกษาเกี่ยวกับการศึกษาไทย รวมถึงแหล่งเรียนรู้ หลักสูตร และค่ายต่าง ๆ โดยจัดเนื้อหาหลายรูปแบบไว้ในพื้นที่เดียว เพื่อช่วยให้ผู้ใช้เข้าถึงและทำความเข้าใจประเด็นด้านการศึกษาได้สะดวกขึ้น", "Future Education is a Thai-language website presenting issues, news, and case studies about Thai education, alongside learning resources, courses, and camps. It brings these materials together to help users explore and understand education topics more easily."],
  ["ความสนใจในปัญหาการศึกษาไทยนำไปสู่แนวคิดที่จะรวบรวมและนำเสนอประเด็นเหล่านี้ ให้เข้าใจง่ายและเข้าถึงได้ผ่านเว็บไซต์", "An interest in Thai education challenges inspired the idea of bringing these topics together and making them easier to understand and access through a website."],
  ["ปัญหา ข่าว และกรณีศึกษาเกี่ยวกับการศึกษาไทย", "Issues, news, and case studies about Thai education"],
  ["แหล่งเรียนรู้ หลักสูตร และค่าย", "Learning resources, courses, and camps"],
  ["สถานการณ์จำลองที่ให้ผู้ใช้เลือกเส้นทางและคำตอบ", "Interactive scenarios where users choose their own paths and responses"],
  ["ผู้ใช้สามารถเลือกเส้นทางและคำตอบในสถานการณ์จำลองได้ ทำให้การสำรวจประเด็นการศึกษาเป็นประสบการณ์ที่มีส่วนร่วมมากกว่าการอ่านข้อมูลเพียงอย่างเดียว", "Users can choose paths and responses in interactive scenarios, making the exploration of education topics more engaging than reading information alone."],
  ["สร้างเว็บไซต์ด้วย HTML, CSS, JavaScript และ Bootstrap พร้อมใช้ไลบรารีสำหรับองค์ประกอบหน้าเว็บ และใช้ PHP สำหรับประมวลผลฟอร์มติดต่อ", "Built the website with HTML, CSS, JavaScript, and Bootstrap, using libraries for interface components and PHP to process the contact form."],
  ["ความท้าทายคือการจัดระเบียบเนื้อหาหลายหน้าและเชื่อมโยงหน้าต่าง ๆ ให้ผู้ใช้เข้าถึงทั้งข้อมูลและสถานการณ์จำลองได้สะดวก ผลงานนี้รวบรวมเนื้อหาหลายรูปแบบไว้ในเว็บไซต์เดียว และนำเสนอประเด็นการศึกษาผ่านสถานการณ์จำลองแบบมีตัวเลือก", "The challenge was organizing multiple pages and connecting them so users could easily access both information and interactive scenarios. The project brings varied content together in one website and presents education topics through choice-based scenarios."],
  ["การศึกษาไทย", "Thai education"],
  ["หลัก", "CORE"],
  ["ทักษะหลัก", "Core Skills"],
  ["สนับสนุน", "SUPPORTING"],
  ["ทักษะสนับสนุน", "Supporting Skills"],
  ["เครื่องมือ", "TOOLS"],
  ["ภาษาและเครื่องมือ", "Languages & Tools"],
  ["ภาษา", "LANGUAGES"],
  ["ความสามารถทางภาษา", "Languages"],
  ["การเขียนโปรแกรม:", "Programming:"],
  ["เครื่องมือ:", "Tools:"],
  ["การเรียนรู้ของเครื่อง · การวิเคราะห์ทางสถิติ · การประเมินและปรับปรุงโมเดล · การเขียนพรอมป์ต์ AI", "Machine Learning · Statistical Analysis · Model Evaluation & Optimization · AI Prompting"],
  ["OOP · พื้นฐานการออกแบบระบบ · การสื่อสารกับผู้มีส่วนได้ส่วนเสีย · การเล่าเรื่องด้วยข้อมูล · ความตระหนักด้านความเป็นส่วนตัวของข้อมูล · การทดสอบเจาะระบบ", "OOP · System Design Fundamentals · Stakeholder Communication · Data Storytelling · Data Privacy Awareness · Penetration Testing"],
  ["ไทย (เจ้าของภาษา) · อังกฤษ (คล่องแคล่ว) · จีน (พื้นฐาน)", "Thai (Native) · English (Fluent) · Chinese (Basic)"],
  ["กลับไปหน้า Portfolio ↑", "Back to portfolio ↑"],
  // Shared English UI copy used by the case-study pages.
  ["Back to portfolio", "กลับไปหน้า Portfolio"],
  ["Details", "รายละเอียด"],
  ["Project details", "รายละเอียดโครงการ"],
  ["Project overview", "ภาพรวมโครงการ"],
  ["Overview", "ภาพรวม"],
  ["Experience", "ประสบการณ์"],
  ["Profile", "ประวัติ"],
  ["Contact", "ติดต่อ"],
  ["Projects", "ผลงาน"],
  ["Development", "การพัฒนา"],
  ["Activities", "กิจกรรม"],
  ["Inspiration", "แรงบันดาลใจ"],
  ["What I Presented", "สิ่งที่นำเสนอ"],
  ["Interactive Scenarios", "สถานการณ์จำลอง"],
  ["Challenges & Achievements", "ความท้าทายและสิ่งที่ได้ทำสำเร็จ"],
  ["Technology & Topics", "เทคโนโลยีและหัวข้อ"],
  ["Certificate", "เกียรติบัตร"],
  ["Project", "โครงการ"],
  ["Team", "ทีม"],
  ["Focus", "ประเด็นหลัก"],
  ["โครงการ", "Program"],
  ["Visit Website", "ทดลองเว็บไซต์"],
  ["View Source Code", "ดู Source Code"],
  ["Project Links", "ลิงก์โครงการ"],
  ["Read Training Summary", "อ่านสรุปการอบรม"],
  ["View Project Details", "ดูรายละเอียดโครงการ"],
  ["View Activity Details", "ดูรายละเอียดกิจกรรม"],
  ["View Competition Details", "ดูรายละเอียดการแข่งขัน"],
  ["Learning resources, courses, and camps", "แหล่งเรียนรู้, courses และ camps"],
  ["Screenshots", "ภาพหน้าจอ"],
  ["Data research and context", "การวิจัยข้อมูลและบริบท"],
  ["Community policies", "นโยบายชุมชน"],
  ["Online community", "ชุมชนออนไลน์"],
  ["Environmental action and rankings", "การดูแลสิ่งแวดล้อมและตารางอันดับ"],
  ["Emergency notifications and maps", "การแจ้งเตือนฉุกเฉินและแผนที่"],
  ["Community commerce", "การค้าชุมชน"],
  ["Development plan", "แผนการพัฒนา"],
  ["Background", "ที่มา"],
  ["Problem", "ปัญหา"],
  ["Solution", "แนวทางแก้ปัญหา"],
  ["Research", "การวิจัย"],
  ["Methodology", "Methodology"],
  ["Objectives", "วัตถุประสงค์"],
  ["Features", "Features"],
  ["Key features", "Key features"],
  ["Process", "Process"],
  ["Results", "Results"],
  ["Impact", "Impact"],
  ["Challenges", "Challenges"],
  ["Achievements", "Achievements"],
  ["What I learned", "สิ่งที่ได้เรียนรู้"],
  ["Project outcomes", "ผลลัพธ์ของโครงการ"],
  ["Concept", "Concept"],
  ["Tools", "Tools"],
  ["Technologies", "Technologies"],
  ["Technology", "Technology"],
  ["Timeline", "Timeline"],
  ["Gallery", "Gallery"],
  ["Case study", "Case study"],
  ["Summary", "สรุป"],
  ["การแข่งขัน", "Competition"],
  ["กรณีศึกษา", "Case study"],
  ["สิ่งที่ได้เรียนรู้", "What I learned"],
  ["สิ่งที่ได้รับ", "What I gained"],
  ["ขั้นตอนพัฒนา", "Development process"],
  ["ขั้นตอนต่อยอดที่เสนอ", "Proposed next steps"],
  ["สรุปรายวัน", "Daily summary"],
  ["โมเดล", "Model"],
  ["แนวทาง", "Approach"],
  ["ระบบ AI", "AI system"],
  ["การต่อยอด", "Next steps"],
  ["แนวคิดโครงการ", "Project concept"],
  ["ภาพรวมแนวคิด", "Concept overview"],
  ["ภาพรวมข้อเสนอ", "Proposal overview"],
  ["ภาพรวมหลักสูตร", "Course overview"],
  ["ภาพรวมแนวคิด", "Concept overview"],
  ["กิจกรรมนี้เกี่ยวกับอะไร", "About the activity"],
  ["ปัญหาที่ต้องการแก้", "Problem to solve"],
  ["บริบทและโจทย์", "Context and challenge"],
  ["ข้อมูลที่ใช้", "Data used"],
  ["การเตรียมข้อมูล", "Data preparation"],
  ["การปรับประสบการณ์รายบุคคล", "Personalized experience"],
  ["แนวทางด้านเทคโนโลยี", "Technology approach"],
  ["ขอบเขตและสถานะ", "Scope and status"],
  ["ขอบเขตและสถานะของแนวคิด", "Concept scope and status"],
  ["สถานะและขอบเขต", "Status and scope"],
  ["องค์ประกอบของแนวคิด", "Concept components"],
  ["แนวคิดและเทคนิค", "Concepts and techniques"],
  ["ทักษะและเครื่องมือ", "Skills and tools"],
  ["แนวคิดหลัก", "Key concepts"],
  ["หัวข้อการเรียนรู้", "Learning topics"],
  ["หมวดทักษะ", "Skill areas"],
  ["หกด้านของแนวทาง Big Data", "Six areas of the Big Data approach"],
  ["ข้อมูลและการเตรียม", "Data and preparation"],
  ["การเตรียมแล็บและพื้นฐาน", "Lab setup and fundamentals"],
  ["ขั้นตอนตรวจสอบ", "Verification process"],
  ["เครื่องมือที่ใช้", "Tools used"],
  ["ประสบการณ์และฟีเจอร์", "Experience and features"],
  ["การวิเคราะห์เสียงหลายชั้น", "Multilayer audio analysis"],
  ["การใช้งาน", "How it works"],
  ["รูปแบบเกม", "Game format"],
  ["คุณค่าที่คาดหวัง", "Expected value"],
  ["แนวคิดรายได้", "Revenue concept"],
  ["แนวคิดธุรกิจและการขยายผล", "Business model and growth"],
  ["เป้าหมายและตัวชี้วัด", "Goals and metrics"],
  ["สิ่งที่จะปรับปรุงในการแข่งขันครั้งหน้า", "Improvements for the next competition"],
  ["แนวคิดการทำงานแบบนักตรวจสอบ", "Fact-checking approach"],
  ["ความท้าทายที่พบ", "Challenges encountered"],
  ["การประเมินตัวตน", "Self-assessment"],
  ["การเชื่อมต่อ Offline สู่ Online", "Offline-to-online connection"],
  ["ประสบการณ์ออฟไลน์", "Offline experience"],
  ["แพลตฟอร์มออนไลน์", "Online platform"],
  ["องค์ประกอบของแนวคิด", "Concept components"],
  ["สถานะและขอบเขต", "Status and scope"],
  ["แนวคิดและเทคโนโลยีที่เกี่ยวข้อง", "Related concepts and technologies"],
  ["แนวทางและทักษะ", "Approach and skills"],
  ["ความท้าทายและการพัฒนาครั้งต่อไป", "Challenges and next steps"],
  ["สร้างนิสัยและชุมชน", "Building habits and community"],
  ["ความยั่งยืนและความครอบคลุม", "Sustainability and inclusivity"],
  ["แนวคิดธุรกิจและการขยายผล", "Business model and growth"],
  ["การวิเคราะห์เสียงหลายชั้น", "Multilayer audio analysis"],
  ["ทีม", "Team"],
  ["องค์กร", "Organization"],
  ["ผู้จัด", "Organizers"],
  ["หน่วยงานผู้จัด", "Organizations"],
  ["การเข้าร่วม", "Participation"],
  ["วันที่อบรม", "Training dates"],
  ["ประเด็นหลัก", "Focus"],
  ["นวัตกรรม", "Innovation"],
  ["ข้อเสนอ", "Proposal"],
  ["รางวัล", "Recognition"],
  ["Program", "โครงการ"],
  ["แนวทางการสร้างโมเดล", "Modeling approach"],
  ["การออกแบบการประเมิน", "Evaluation design"],
  ["การอธิบายผล", "Explainability"],
  ["งานในอนาคตและการใช้อย่างรับผิดชอบ", "Future work and responsible use"],
  ["ข้อมูลและการเตรียม", "Data and preparation"],
  ["การเตรียมข้อมูล", "Data preparation"],
  ["การสร้างนิสัยและชุมชน", "Building habits and community"],
  ["แนวทางธุรกิจ", "Business model"],
  ["ขั้นตอนต่อยอดที่เสนอ", "Proposed next steps"],
  ["ตัวชี้วัดที่เสนอ", "Proposed metrics"],
  ["ข้อมูลและการเตรียม", "Data and preparation"],
  ["ข้อจำกัดและสถานะ", "Scope and status"],
  ["บริบทและขอบเขต", "Context and scope"],
  ["การแข่งขันและโจทย์", "Competition and challenges"],
  ["หัวข้อในการแข่งขัน", "Competition topics"],
  ["รูปแบบโจทย์และการแข่งขัน", "Challenge and competition format"],
  ["ผลที่ได้รับจากการแข่งขัน", "What I gained from the competition"],
  ["ปัญหาที่ต้องการแก้", "Problem to solve"],
  ["รูปแบบชุดเครื่องมือ", "Toolkit format"],
  ["บริบทและขอบเขต", "Context and scope"],
  ["การใช้ Prompt วิเคราะห์โจทย์", "Using prompts to analyze challenges"],
  ["ใช้ Prompt ช่วยวิเคราะห์โจทย์", "Using prompts to analyze challenges"],
  ["ตรวจสอบคำตอบก่อนเชื่อ", "Verify before trusting an answer"],
  ["ความท้าทายและแนวทางพัฒนาครั้งต่อไป", "Challenges and next steps"],
  ["ห้องตัวอย่าง NocNoc", "NocNoc Room"],
  ["โมเดลแนะนำสินค้า", "Recommendation model"],
  ["การเตรียมข้อมูล", "Data preparation"],
  ["แนวคิดรายได้", "Revenue model"],
  ["ระบบ Transition Engine", "Transition Engine"],
  ["AI และการปรับให้เหมาะกับบุคคล", "AI and personalization"],
  ["Guild และการแข่งขัน", "Guilds and competition"],
  ["กลุ่มเป้าหมายและโอกาส", "Audience and opportunity"],
  ["โมเดลธุรกิจที่เสนอ", "Proposed business model"],
  ["เหตุผลที่ Learnscape แตกต่าง", "Why Learnscape is different"],
  ["ต้นแบบและขอบเขต", "Prototype and scope"],
  ["การพัฒนา", "Development"],
  ["การใช้ AI อย่างรับผิดชอบ", "Responsible AI use"],
  ["ความเสี่ยงและความปลอดภัย", "Risk and safety"],
  ["สิ่งที่ได้เรียนรู้", "What I learned"],
  ["สิ่งที่นำเสนอ", "What I presented"],
  ["ความท้าทายและสิ่งที่ทำสำเร็จ", "Challenges and accomplishments"],
  ["การสร้างต้นแบบ", "Prototyping"],
  ["ขั้นตอนต่อไป", "Next steps"],
  ["แนวคิดและเทคโนโลยี", "Concepts and technologies"],
  ["เครื่องมือและเทคโนโลยี", "Tools and technologies"],
  ["การใช้งาน AI", "Using AI"],
  ["การใช้งาน PayPal Sandbox", "PayPal Sandbox integration"],
  ["สิ่งที่ทำได้สำเร็จ", "Accomplishments"],
  ["สิ่งที่ได้จากการแข่งขัน", "What I learned from the competition"],
  ["จุดแข็งและโอกาส", "Strengths and opportunities"],
  ["วิเคราะห์ลูกค้าและการขาย", "Customer and sales insights"],
  ["เก็บข้อมูลอย่างมีเป้าหมาย", "Purposeful data collection"],
  ["Data & Analytics ในการปฏิบัติงาน", "Data & Analytics in operations"],
  ["แผนงานและผลที่คาดหวัง", "Roadmap and expected outcomes"],
  ["ผลกระทบที่คาดหวัง", "Expected impact"],
  ["ประสบการณ์และฟีเจอร์", "Experience and features"],
  ["AI และการปรับคำแนะนำ", "AI and personalized recommendations"],
  ["ความยั่งยืนและความครอบคลุม", "Sustainability and inclusivity"],
  ["แนวคิดและเทคนิค", "Concepts and techniques"],
  ["ข้อมูลผู้ใช้", "User data"],
  ["ข้อมูลผลิตภัณฑ์", "Product data"],
  ["ข้อมูลปฏิสัมพันธ์", "Interaction data"],
  ["ข้อมูลบริบท", "Contextual data"],
  ["การประยุกต์ใช้งาน", "Applications"],
  ["การวิเคราะห์เสียงหลายชั้น", "Multilayer audio analysis"],
  ["อารมณ์และบริบท", "Mood and context"],
  ["โครงสร้างเพลง", "Track structure"],
  ["คุณลักษณะทางเทคนิค", "Technical features"],
  ["แนวคิดโครงการ", "Project concept"],
  ["แนวคิดธุรกิจและการขยายผล", "Business model and growth"],
  ["แนวทางพัฒนาต่อ", "Future development"],
  ["ขอบเขตและสถานะของแนวคิด", "Concept scope and status"],
  ["แนวทางด้านเทคโนโลยี", "Technology approach"],
  ["การปรับประสบการณ์รายบุคคล", "Personalized experience"],
  ["สิ่งที่จะพัฒนาในครั้งต่อไป", "Next steps"],
  ["กิจกรรมตั้งเป้าหมาย", "Goal-setting activity"],
  ["แบบฝึกสะท้อนตัวตน", "Self-reflection exercise"],
  ["กิจกรรมสำรวจอารมณ์", "Exploring emotions"],
  ["ปัญหาและบริบท", "Problem and context"],
  ["แนวคิดการทำงานแบบนักตรวจสอบ", "Fact-checking approach"],
  ["ขั้นตอนการใช้งาน", "How it works"],
  ["แนวทางด้าน AI", "AI approach"],
  ["ความท้าทายที่พบ", "Challenges encountered"],
  ["สิ่งที่ได้รับ", "What I gained"],
  ["การปรับประสบการณ์เฉพาะบุคคล", "Personalization"],
  ["การประเมินตัวตน", "Self-assessment"],
  ["ขอบเขตและสถานะของโครงการ", "Project scope and status"],
  ["ภาพรวมข้อเสนอ", "Proposal overview"],
  ["ภาพรวมแนวคิด", "Concept overview"],
  ["ภาพรวมโครงการ", "Project overview"],
  ["สรุปการอบรม", "Training summary"],
  ["หัวข้อการเรียนรู้ในการอบรม", "Training topics"],
  ["วันที่อบรม", "Training dates"],
  ["ภาพรวมหลักสูตร", "Course overview"],
  ["ขั้นตอนการตรวจสอบ", "Verification steps"],
  ["เครื่องมือและแนวทาง", "Tools and approach"],
  ["ความท้าทายที่พบ", "Challenges encountered"],
  ["การแข่งขันคืออะไร", "About the competition"],
  ["การแข่งนี้คืออะไร", "About the competition"],
  ["รูปแบบการทำงาน", "How it works"],
  ["กิจกรรมและประสบการณ์", "Activities and experience"],
  ["ความเสี่ยงและความเป็นส่วนตัว", "Risk and privacy"],
  ["การเรียนรู้และผลลัพธ์", "Learning and outcomes"],
  ["กิจกรรมที่เข้าร่วม", "Activities"],
  ["โอกาสทางธุรกิจ", "Business opportunity"],
  ["ปัญหาที่พบ", "Challenges"],
  ["แนวทางแก้ไข", "Solution approach"],
  ["แนวคิดผลิตภัณฑ์", "Product concept"],
  ["ความเป็นมา", "Background"],
  ["แนวคิดการพัฒนา", "Development concept"],
  ["ทักษะและสิ่งที่ได้เรียนรู้", "Skills and learning"],
  ["ความท้าทายในการพัฒนา", "Development challenges"],
  ["สรุปผลการเรียนรู้", "Learning summary"],
  ["ที่มาและแรงบันดาลใจ", "Background and inspiration"],
  ["โอกาสและกลุ่มเป้าหมาย", "Opportunity and audience"],
  ["เป้าหมายและผลลัพธ์", "Goals and outcomes"],
  ["การแก้ปัญหา", "Problem solving"],
  ["แผนการพัฒนา", "Development plan"],
  ["สรุปกิจกรรม", "Activity summary"],
  ["โครงการและการอบรม", "Programs and training"],
  ["กิจกรรมและการแข่งขัน", "Activities and competitions"],
  ["เทคโนโลยีที่ใช้", "Technologies used"],
  ["แนวคิดและเครื่องมือ", "Concepts and tools"],
  ["สิ่งที่นำไปใช้", "Applications"],
  ["ผลการเรียนรู้", "Learning outcomes"],
  ["เป้าหมายของโครงการ", "Project goals"],
  ["สิ่งที่ทำ", "What I did"],
  ["ความท้าทาย", "Challenges"],
  ["ผลลัพธ์", "Results"],
  ["What is Learnscape?", "Learnscape คืออะไร"],
  ["The learning adventure", "การผจญภัยเพื่อการเรียนรู้"],
  ["Guilds and competition", "Guild และการแข่งขัน"],
  ["AI and personalization", "AI และการปรับให้เหมาะกับแต่ละบุคคล"],
  ["Audience and opportunity", "กลุ่มเป้าหมายและโอกาส"],
  ["Proposed business model", "โมเดลธุรกิจที่เสนอ"],
  ["Why Learnscape is different", "จุดเด่นของ Learnscape"],
  ["Prototype and scope", "ต้นแบบและขอบเขต"],
  ["Data research and context", "การวิจัยข้อมูลและบริบท"],
  ["Community policies", "นโยบายชุมชน"],
  ["Online community", "ชุมชนออนไลน์"],
  ["Environmental action and rankings", "การดูแลสิ่งแวดล้อมและตารางอันดับ"],
  ["Emergency notifications and maps", "การแจ้งเตือนฉุกเฉินและแผนที่"],
  ["Community commerce", "การค้าชุมชน"],
  ["What is VentureQuest AI?", "VentureQuest AI คืออะไร"],
  ["Built with", "พัฒนาด้วย"],
  ["The problem", "ปัญหา"],
  ["The learning adventure", "การผจญภัยเพื่อการเรียนรู้"],
  ["Our approach", "แนวทางของเรา"],
  ["How we built it", "การพัฒนา"],
  ["What it does", "ความสามารถของระบบ"],
  ["Challenges we ran into", "ความท้าทายที่พบ"],
  ["Accomplishments", "สิ่งที่ทำได้สำเร็จ"],
  ["What we learned", "สิ่งที่ได้เรียนรู้"],
  ["What’s next for VentureQuest AI", "แนวทางต่อยอด VentureQuest AI"],
  ["Near-term improvements", "แนวทางปรับปรุงระยะใกล้"],
  ["Next product stage", "ระยะพัฒนาผลิตภัณฑ์ถัดไป"],
  ["Longer-term vision", "วิสัยทัศน์ระยะยาว"],
  ["What is the competition?", "การแข่งขันคืออะไร"],
  ["What I learned from the competition", "สิ่งที่ได้เรียนรู้จากการแข่งขัน"],
  ["Proposed metrics", "ตัวชี้วัดที่เสนอ"],
  ["Scope and status", "ขอบเขตและสถานะ"],
  ["Concept overview", "ภาพรวมแนวคิด"],
  ["Project overview", "ภาพรวมโครงการ"],
  ["About the activity", "เกี่ยวกับกิจกรรม"],
  ["Training summary", "สรุปการอบรม"],
  ["Learning topics", "หัวข้อการเรียนรู้"],
  ["โครงการ", "Project"],
  ["กิจกรรม", "Activity"],
  ["การแข่งขัน", "Competition"],
  ["เทคโนโลยีและหัวข้อของโครงการ", "Project technologies and topics"],
  ["ลิงก์โครงการ", "Project links"],
  ["บูท Pop-up ในธีม “สถานีสำรวจเส้นทางชีวิต” ประกอบด้วยจุดประสบการณ์ที่เชื่อมกัน", "A pop-up booth themed as a “Life Path Exploration Station,” with connected interactive stations."],
  ["ตู้ Kiosk:", "Kiosk:"],
  ["ตอบคำถามสั้นและรับ Ticket สรุปการวิเคราะห์ตัวตน", "Answer a short questionnaire and receive a ticket summarizing the self-assessment."],
  ["ทดลองทำโจทย์จำลองวิชาชีพผ่านแท็บเล็ต", "Try simulated career tasks on a tablet."],
  ["แนวคิดประมวลผลภาพเพื่อจำลองภาพตัวเองในอนาคต", "A concept for processing images to preview a possible future self."],
  ["เชื่อม Ticket และประสบการณ์ในงานเข้ากับบัญชีหรือเส้นทางออนไลน์", "Connect the event ticket and experience to an account or online journey."],
  ["เว็บแอปแบบ Responsive สำหรับใช้งานต่อจากกิจกรรมหรือเริ่มต้นจากที่บ้าน", "A responsive web app for continuing after the event or starting from home."],
  ["ระบบวิเคราะห์โปรไฟล์และความสนใจเพื่อสำรวจสาขาที่อาจเหมาะสม", "Analyze profiles and interests to explore potentially suitable fields of study."],
  ["ภารกิจจำลองการทำงานรายวันเพื่อทดลองทักษะและลักษณะงาน", "Daily simulated work tasks to try out skills and job activities."],
  ["Skill Roadmap แสดงแนวทางพัฒนาทักษะต่อไป", "A Skill Roadmap showing possible next steps for skill development."],
  ["การอัปโหลดภาพผ่านเว็บเป็นทางเลือกสำหรับผู้ที่ไม่ได้มาร่วม Pop-up", "Uploading an image through the website is an option for people who cannot attend the pop-up."],
  ["AI และการประเมินตัวตน", "AI and self-assessment"],
  ["กรอบ Diagnostic Framework สังเคราะห์คำถามเรื่องความถนัด ทัศนคติ และวิชาที่ชอบให้อยู่ในแบบประเมินสั้นประมาณ 4–5 ข้อ เพื่อให้เริ่มต้นได้ง่าย และนำข้อมูลไปใช้สำรวจความเป็นไปได้ของเส้นทางการเรียน", "The Diagnostic Framework concept condenses questions about strengths, attitudes, and favorite subjects into a short assessment of about four or five questions. This makes it easier to get started and use the results to explore possible education paths."],
  ["แนวคิด AI ครอบคลุมการวิเคราะห์โปรไฟล์ การปรับโจทย์จำลองงาน และการสร้างภาพอาชีพในอนาคต โดยเอกสารที่ให้มายังไม่ได้ระบุโมเดลหรือผู้ให้บริการ AI ที่ใช้จริง", "The AI concept covers profile analysis, adapting simulated work tasks, and generating images of possible future careers. The provided materials do not specify which AI model or service would be used."],
  ["เชื่อมต่อ Offline สู่ Online", "Connecting offline and online experiences"],
  ["ออกแบบ O2O Connection ให้ Ticket หรือภาพจากกิจกรรมเชื่อมไปยังประสบการณ์ออนไลน์ ด้วย QR Code ผู้เข้าร่วมจึงกลับมาดูแนวทางของตัวเองและทำภารกิจต่อบนมือถือได้", "The O2O connection links an event ticket or photo to an online experience through a QR code, allowing participants to revisit their guidance and continue activities on a phone."],
  ["Gamification และระบบบันทึกความต่อเนื่องเสนอให้ชวนผู้ใช้กลับมาฝึกทักษะ เช่น ทำภารกิจต่อเนื่อง 30 วัน และอาจเชื่อมกับสิทธิ์เข้าถึงคอร์สหรือเครื่องมือ", "Gamification and progress tracking are proposed to encourage users to keep practicing, such as completing activities for 30 consecutive days, with possible access to courses or tools."],
  ["ระยะที่ 1 · ออกแบบเส้นทางประสบการณ์และ Prompt", "Phase 1 · Design the experience and prompts"],
  ["ออกแบบชุดคำถามวิเคราะห์ความถนัด ทัศนคติ และความสนใจจำนวน 4–5 ข้อ", "Design a set of four or five questions to assess strengths, attitudes, and interests."],
  ["วาง Prompt Architecture เพื่อกำหนดวิธีนำข้อมูลไปสร้างผลวิเคราะห์และประสบการณ์เฉพาะบุคคล", "Plan the prompt architecture for turning inputs into analysis and personalized experiences."],
  ["กำหนดการเชื่อมข้อมูลจาก Ticket และภาพหน้างานสู่ระบบออนไลน์ด้วย QR Code", "Define how ticket and event-photo data will connect to the online system through QR codes."],
  ["ระยะที่ 2 · พัฒนาระบบและเชื่อมต่ออุปกรณ์", "Phase 2 · Develop the system and connect devices"],
  ["วางแผนพัฒนา Front-end, Back-end และฐานข้อมูลสำหรับโปรไฟล์กับความคืบหน้าของ Skill Roadmap", "Plan the front end, back end, and database for profiles and Skill Roadmap progress."],
  ["เชื่อม Kiosk และ Photo Booth กับบริการ AI สำหรับส่งข้อมูลภาพไปประมวลผล", "Connect the kiosk and photo booth to an AI service for image processing."],
  ["ออกแบบระบบบันทึกความต่อเนื่องและภารกิจเพื่อสนับสนุนการกลับมาใช้งาน", "Design progress tracking and activities to encourage users to return."],
  ["ระยะที่ 3 · ทดสอบนำร่องและเปิด Pop-up", "Phase 3 · Run a pilot and launch the pop-up"],
  ["ทดสอบรองรับคำขอภาพและข้อความพร้อมกัน โดยตั้งเป้าประสบการณ์ต่อคนประมาณ 5–7 นาที", "Test handling image and text requests concurrently, targeting an experience of about five to seven minutes per person."],
  ["จัดกิจกรรมในมหาวิทยาลัยและทดลองเส้นทางประสบการณ์ตั้งแต่ Kiosk ถึง Career Photo Booth", "Run a university event and test the participant journey from the kiosk to the Career Photo Booth."],
  ["ส่งต่อผู้เข้าร่วมไปยังเว็บแอปด้วย QR Code เพื่อเริ่มภารกิจบนอุปกรณ์ของตนเอง", "Direct participants to the web app with a QR code so they can start activities on their own devices."],
  ["ระยะที่ 4 · ขยายสู่แพลตฟอร์มออนไลน์", "Phase 4 · Expand to the online platform"],
  ["เปิดใช้ประสบการณ์ออนไลน์สำหรับผู้ที่ไม่สะดวกเข้าร่วม Pop-up พร้อมทางเลือกอัปโหลดภาพ", "Offer the online experience to people who cannot attend the pop-up, with an option to upload an image."],
  ["เสนอภารกิจหรือคำถามรายวันให้ผู้ใช้ฝึกคิดและปรึกษา AI อย่างต่อเนื่อง", "Offer daily activities or questions for users to practice and consult the AI over time."],
  ["ติดตามการกลับมาใช้งานและปรับปรุงคลังโจทย์ให้สอดคล้องกับความต้องการของตลาดงาน", "Track returning users and update the task library to reflect labor-market needs."],
  ["รายละเอียดหน้านี้สรุปจากข้อเสนอแนวคิดและแผนพัฒนาที่ได้รับมา จึงใช้คำว่า “แนวคิด”, “ออกแบบ” และ “วางแผน” สำหรับองค์ประกอบของระบบ รวมถึง AI, Kiosk, Photo Booth, ฐานข้อมูล และการทดสอบ ซึ่งไม่ควรตีความว่าเป็นฟีเจอร์ ที่สร้างและเปิดใช้งานแล้ว", "This page summarizes a concept proposal and development plan. Terms such as “concept,” “design,” and “plan” describe system components—including AI, kiosks, photo booths, databases, and testing—and should not be read as features that have already been built or launched."],
  ["การหาเพลงประกอบที่เข้ากับวิดีโอ งานอีเวนต์ หรือพื้นที่อย่างร้านกาแฟ ใช้เวลาและต้องทดลองฟังเพลงจำนวนมาก ผู้ใช้ยังอาจพบปัญหาเพลงเปลี่ยนแบบฉับพลัน หรือจับคู่ทำนองและโทนเสียงให้เข้ากันได้ไม่แม่นยำ", "Finding music that fits a video, event, or space such as a cafe can take time and require listening to many tracks. Transitions may also feel abrupt, and matching melodies and tones can be difficult."],
  ["HarmonyAI มุ่งลดเวลาคัดเลือกและจัดเรียงเพลง พร้อมช่วยให้การเปลี่ยนผ่าน ระหว่างเพลงเป็นธรรมชาติขึ้น", "HarmonyAI aims to reduce the time spent selecting and arranging tracks while making transitions between songs feel more natural."],
  ["ระบุบริบท:", "Set the context:"],
  ["ป้อน Mood, Genre, Tempo และ Activity ของเนื้อหาหรือสถานที่", "Enter the mood, genre, tempo, and activity associated with the content or venue."],
  ["กรองและให้คะแนน:", "Filter and score:"],
  ["วิเคราะห์ความเหมาะสมของเพลงกับบริบทและจัดอันดับเพลงที่มี High-Fit Score", "Assess how well tracks fit the context and rank those with a high fit score."],
  ["วิเคราะห์การต่อเพลง:", "Analyze transitions:"],
  ["เปรียบเทียบคุณลักษณะเสียงเพื่อหาคู่เพลงที่เปลี่ยนผ่านกันได้", "Compare audio features to find tracks that can transition smoothly."],
  ["จัด Playlist:", "Build a playlist:"],
  ["เรียงเพลงและระบุตำแหน่งเปลี่ยนเพลง เพื่อลดการ Audition และจัดเรียงด้วยตนเอง", "Arrange tracks and identify transition points to reduce manual auditioning and sequencing."],
  ["ใช้ Tempo หรือ BPM เพื่อจับคู่ระดับจังหวะ และวิเคราะห์ Key กับ Harmony เพื่อช่วยให้การเปลี่ยนเพลงมีความกลมกลืน", "Use tempo or BPM to match rhythm, and analyze key and harmony to help transitions sound cohesive."],
  ["ใช้ Mood หรือ Valence กรองให้ตรงกับความรู้สึกที่ต้องการ และใช้ Energy กับ Danceability จัดลำดับพลังงานของ Playlist ให้ค่อย ๆ เพิ่มหรือลดได้เหมาะสม", "Use mood or valence to match the desired feeling, and energy and danceability to shape the playlist's progression."],
  ["วิเคราะห์จังหวะ Beat และ Downbeat เพื่อหาจุด Cue Point สำหรับ Crossfade หรือการ Mix", "Analyze beats and downbeats to find cue points for crossfades or mixing."],
  ["คำนวณ Matching Score ระหว่างช่วงท้ายของเพลงหนึ่งกับช่วงต้นของอีกเพลง โดยให้น้ำหนักกับ Key และ Tempo", "Calculate a matching score between the end of one track and the beginning of another, prioritizing key and tempo."],
  ["ตรวจจับ Cue Point หรือ Time Stamp ที่จังหวะและทำนองเหมาะกับการเปลี่ยนเพลง", "Detect cue points or timestamps where the rhythm and melody are suitable for a transition."],
  ["จัดการ Fade-out และ Fade-in ด้วยแนวคิด Crossfade เพื่อให้การเปลี่ยน Key หรือ Tempo เป็นธรรมชาติ", "Use a crossfade with fade-out and fade-in to make changes in key or tempo feel natural."],
  ["เสนอแนวคิด Audio Bridge สั้น ๆ ที่สร้างขึ้นเพื่อเชื่อมเพลงซึ่งมีคุณสมบัติต่างกันมาก", "Propose a short generated audio bridge to connect tracks with very different characteristics."],
  ["ในเอกสาร Analytical AI และ Machine Learning Classification เป็นแนวทางหลัก สำหรับค้นหาและจัดเรียง ส่วน Generative AI ถูกเสนอเป็นทางเลือกสำหรับสร้าง ชิ้นเสียงเปลี่ยนผ่าน ไม่ใช่การสร้างเพลงเต็มเพลง", "The materials describe analytical AI and machine-learning classification as the main approaches for searching and arranging tracks. Generative AI is proposed only as an option for creating short transition audio, not full songs."],
  ["เลือกเพลงประกอบและจัดลำดับให้สอดคล้องกับ Mood & Tone ของวิดีโอ", "Select and sequence music to match a video's mood and tone."],
  ["วางเพลย์ลิสต์ตามกิจกรรมและพลังงานที่ต้องการตลอดช่วงงาน", "Build playlists around the event's activities and desired energy."],
  ["สร้างบรรยากาศทางดนตรีต่อเนื่องให้พื้นที่ เช่น ร้านกาแฟ", "Create a consistent musical atmosphere for spaces such as cafes."],
  ["วิสัยทัศน์ของโครงการคือการเป็น “AI Music Director” ที่ช่วยดูแล Soundtrack ให้กับเนื้อหา กิจกรรม และพื้นที่ต่าง ๆ", "The project's vision is an “AI Music Director” that helps shape soundtracks for content, events, and spaces."],
  ["เอกสารที่ได้รับนำเสนอปัญหา แนวทางการทำงาน หน้าจอผลิตภัณฑ์ และแนวคิด AI ของ HarmonyAI แต่ไม่ได้ระบุรายละเอียดเทคโนโลยีที่นำไปพัฒนาจริง แหล่งข้อมูลเพลง หรือ URL สำหรับทดลองใช้งาน จึงอธิบายองค์ประกอบเหล่านี้ในฐานะแนวคิดจากเอกสาร ไม่ใช่การยืนยันว่าฟีเจอร์ทั้งหมดพร้อมใช้งานแล้ว", "The provided materials describe HarmonyAI's problem, workflow, product screens, and AI concept, but do not specify the implemented technology, music sources, or a demo URL. These elements are therefore presented as concepts from the materials, not as confirmation that all features are available."],
  ["ผู้ชายจำนวนมากยังไม่แน่ใจว่าควรเลือกผลิตภัณฑ์หรือจัดลำดับการดูแลตัวเองอย่างไร บางคนขาดแรงจูงใจจนทำกิจวัตรได้ไม่ต่อเนื่อง และไม่มั่นใจว่าทรงผม กลิ่นหอม หรือการแต่งตัวแบบไหนเหมาะกับตัวเอง", "Many men are unsure which products to choose or how to organize a personal-care routine. Some struggle to stay motivated and are uncertain which hairstyles, fragrances, or clothing suit them."],
  ["L’Reborn เสนอการรวมคำแนะนำด้าน Grooming และ Lifestyle ไว้ในประสบการณ์เดียว เพื่อช่วยลดความยุ่งยาก สร้างความมั่นใจ และทำให้การดูแลตัวเองเริ่มต้นได้ง่ายขึ้น", "L’Reborn brings grooming and lifestyle guidance together in one experience to simplify personal care, build confidence, and make it easier to get started."],
  ["แนะนำกิจวัตรดูแลผิวและขั้นตอนการใช้ผลิตภัณฑ์จากการวิเคราะห์ลักษณะผิว", "Recommend skincare routines and product steps based on an analysis of skin characteristics."],
  ["เสนอทรงผมและการดูแลหนวดเคราให้เข้ากับรูปหน้าและกิจวัตร", "Suggest hairstyles and beard care suited to face shape and routine."],
  ["แนะนำผลิตภัณฑ์ตามกิจกรรม ตารางประจำวัน และไลฟ์สไตล์", "Recommend products based on activities, daily schedules, and lifestyle."],
  ["ช่วยเลือกสีและการแต่งตัวให้เข้ากับรูปร่าง โทนผิว และแผนในแต่ละวัน", "Help choose colors and outfits that suit body type, skin tone, and daily plans."],
  ["แนวคิดแชตบอตสำหรับตอบคำถามและให้คำแนะนำเฉพาะบุคคล", "A chatbot concept for answering questions and providing personalized guidance."],
  ["ใช้ AR ทดลองทรงผมหรือหนวดเคราก่อนตัดสินใจเปลี่ยนลุค", "Use AR to preview hairstyles or beards before changing a look."],
  ["แนวคิดเสนอให้ AI และ Machine Learning วิเคราะห์ข้อมูล เช่น รูปหน้า ลักษณะผิว รูปร่าง พฤติกรรม และความชอบ เพื่อปรับคำแนะนำด้าน Grooming ให้ตรงกับแต่ละคน ระบบ Recommendation อาจนำความสนใจและประวัติการเลือกใช้มาช่วยแนะนำผลิตภัณฑ์", "The concept proposes using AI and machine learning to analyze face shape, skin, body type, behavior, and preferences, then tailor grooming guidance. A recommendation system could also use interests and past choices to suggest products."],
  ["ฟีเจอร์ AI Progress Tracker อาจเปรียบเทียบภาพหรือความคืบหน้าการดูแลผิว ส่วน Generative AI Chatbot ทำหน้าที่เป็นโค้ชสำหรับถามตอบแบบต่อเนื่อง ทั้งหมดเป็นฟีเจอร์ตามแนวคิดในเอกสาร ไม่ใช่การยืนยันว่ามีการพัฒนาใช้งานจริงแล้ว", "An AI Progress Tracker could compare photos or skincare progress, while a Generative AI chatbot could provide ongoing coaching. These are concepts described in the materials, not confirmation of built or deployed features."],
  ["Gamified Habit Tracking และกิจกรรมอย่าง “7-Day Glow-Up” เสนอให้ผู้ใช้ตั้งเป้าหมาย ดูแลตัวเองอย่างสม่ำเสมอ และแบ่งปันความคืบหน้า ระบบแต้มและรางวัลอาจช่วยสร้างแรงจูงใจและการมีส่วนร่วมกับชุมชน", "Gamified habit tracking and activities such as “7-Day Glow-Up” could help users set goals, maintain routines, and share progress. Points and rewards may encourage motivation and community participation."],
  ["แนวคิดยังรวมการปรึกษาผู้เชี่ยวชาญด้าน Grooming หรือช่างตัดผมแบบ Live Q&A เพื่อเชื่อมคำแนะนำดิจิทัลเข้ากับประสบการณ์จากผู้เชี่ยวชาญ", "The concept also includes live Q&A with grooming experts or barbers, connecting digital guidance with professional experience."],
  ["แนะนำผลิตภัณฑ์ที่คำนึงถึงทางเลือกที่ยั่งยืน เติมผลิตภัณฑ์ได้ และลดการสร้างขยะ", "Recommend sustainable options, refillable products, and choices that reduce waste."],
  ["ให้ความรู้เรื่องส่วนผสมและการเลือกใช้อย่างพอดี เพื่อลดการซื้อหรือใช้เกินความจำเป็น", "Explain ingredients and encourage informed use to help avoid unnecessary purchases or overuse."],
  ["ออกแบบคำแนะนำให้คำนึงถึงสภาพผิวและความหลากหลายทางเชื้อชาติ", "Design guidance that accounts for different skin conditions and ethnic diversity."],
  ["มีแนวคิดให้ฟีเจอร์พื้นฐานเข้าถึงได้โดยไม่จำกัดงบประมาณ และสามารถขยายสู่โซลูชัน Beauty Tech ที่ครอบคลุมกลุ่มผู้ใช้มากขึ้น", "The concept aims to make basic features accessible regardless of budget and expand into Beauty Tech solutions for a broader range of users."],
  ["เอกสารเสนอรูปแบบ Freemium โดยฟีเจอร์พื้นฐานใช้ฟรี และอาจมีแพ็กเกจสมาชิก สำหรับการวิเคราะห์ขั้นสูงหรือ AR Styling โดยมีช่วงราคา €5–10 ต่อเดือนเป็นตัวอย่าง รวมถึงการแนะนำและจำหน่ายผลิตภัณฑ์ผ่านแอป", "The materials propose a freemium model with basic features at no cost and optional subscriptions for advanced analysis or AR styling; €5–10 per month is given as an example. The app could also recommend and sell products."],
  ["โอกาสความร่วมมือเพิ่มเติม ได้แก่ ร้านตัดผม ร้านเสริมสวย ศูนย์สุขภาพ และแบรนด์แฟชั่น พร้อมแนวคิดขยายหลายภาษาและปรับคำแนะนำตามภูมิอากาศกับวัฒนธรรม ทั้งหมดนี้เป็นข้อเสนอทางธุรกิจ ไม่ใช่บริการที่ยืนยันว่าเปิดให้ใช้งานแล้ว", "Potential partners include barbershops, salons, wellness centers, and fashion brands. The proposal also considers multiple languages and guidance adapted to local climate and culture. These are business ideas, not confirmed live services."],
  ["ผู้ใช้งานประจำวันและอัตราการทำ Routine สำเร็จ", "Daily active users and routine completion rate"],
  ["การซื้อผลิตภัณฑ์ที่ได้รับคำแนะนำผ่านแพลตฟอร์ม", "Purchases of products recommended through the platform"],
  ["สัดส่วนผู้ใช้ที่ทำกิจวัตรต่อเนื่องเกิน 30 วัน", "Share of users who maintain a routine for more than 30 days"],
  ["สัดส่วนผู้ใช้ที่เลือกผลิตภัณฑ์ทางเลือกเป็นมิตรต่อสิ่งแวดล้อม", "Share of users choosing environmentally friendly product alternatives"],
  ["เอกสารเสนอให้สร้างต้นแบบและทดสอบกับผู้ใช้กลุ่มแรก จากนั้นเชื่อมคำแนะนำกับแบรนด์ ภายใน L’Oréal และทดลองเปิดตัวในตลาดหลัก ก่อนขยายสู่ตลาดนานาชาติ พร้อมพัฒนาการรองรับภาษาและบริบทท้องถิ่น", "The proposal recommends building a prototype and testing it with early users, connecting recommendations to L’Oréal brands, piloting in key markets, and then expanding internationally with localized languages and guidance."],
  ["การต่อยอดอาจรวมการขยายจาก Men’s Grooming ไปสู่ Lifestyle Advisory และการให้บริการเครื่องมือ AI แก่ร้านตัดผม ร้านเสริมสวย หรือพันธมิตรค้าปลีก หน้านี้สรุปข้อเสนอจากเอกสาร ไม่ได้สื่อว่าขั้นตอนเหล่านี้ดำเนินการเสร็จแล้ว", "Possible next steps include expanding from men’s grooming to lifestyle advice and offering AI tools to barbershops, salons, or retail partners. This page summarizes proposals; it does not imply these steps are complete."],
  ["ฟีเจอร์ AI, AR, ระบบสมาชิก, การขายสินค้า และความร่วมมือกับพาร์ตเนอร์ เป็นแนวคิดที่เสนอไว้ในเอกสาร ไม่มีการระบุว่ามีต้นแบบหรือบริการจริงในข้อมูลที่ได้รับ", "AI and AR features, subscriptions, product sales, and partner collaborations are concepts in the materials; the information provided does not confirm a prototype or live service."],
  ["กิจกรรมตั้งเป้าหมายใช้กรอบ SMART Goal เพื่อช่วยให้ผู้เข้าร่วมเปลี่ยนความคิดกว้าง ๆ ให้เป็นเป้าหมายที่ชัดเจนและนำไปลงมือทำได้ พร้อมแนวคิดเกมการ์ดเพื่อทำให้ การสำรวจเป้าหมายมีส่วนร่วมมากขึ้น", "The goal-setting activity uses the SMART framework to help participants turn broad ideas into clear, actionable goals. A card-game format is proposed to make exploring goals more engaging."],
  ["ชวนค้นหาสิ่งที่สนใจและ Passion ของตัวเอง", "Explore personal interests and passions."],
  ["เชื่อมเป้าหมายเข้ากับ Love of Learning, Perseverance, Prudence และ Zest", "Connect goals with Love of Learning, Perseverance, Prudence, and Zest."],
  ["ชวนคิดว่าจะนำความรักในการเรียนรู้ไปปรับใช้กับเป้าหมายได้อย่างไร", "Reflect on how a love of learning can support personal goals."],
  ["อ้างอิงแนวคิด SMART Goal และ PERMA: Accomplishment ตามเอกสารนำเสนอ", "References the SMART goal framework and PERMA's Accomplishment element, as described in the presentation."],
  ["แบบฝึกสะท้อนตัวตนชวนมองตัวเองจากสามมุม ได้แก่ มุมมองของตัวเอง จุดแข็งที่อาจซ่อนอยู่ และมุมมองจากคนอื่น เป้าหมายคือช่วยให้ผู้เข้าร่วม มองเห็นจุดแข็งและคุณค่าของตนเองผ่านการ Reflect", "The self-reflection exercise invites participants to consider three perspectives: their own view, strengths they may have overlooked, and how others see them. It aims to help participants recognize their strengths and values through reflection."],
  ["เอกสารกล่าวถึง Character Strengths และ Human Design เป็นแนวคิดประกอบกิจกรรม ไม่ใช่การประเมินหรือวินิจฉัยบุคลิกภาพทางวิทยาศาสตร์", "The materials mention Character Strengths and Human Design as activity concepts, not as scientific personality assessments or diagnoses."],
  ["กิจกรรมใช้ Positive Self-Talk และ Flash Card เพื่อฝึกถ้อยคำที่ช่วยมองตัวเอง ในเชิงสนับสนุน ตัวอย่างในเอกสารคือ “ฉันฉลาดและสามารถตัดสินใจได้ด้วยตนเอง” ซึ่งชวนให้ผู้เข้าร่วมลองสังเกตและเลือกคำพูดกับตัวเองอย่างตั้งใจ", "The activity uses positive self-talk and flash cards to practice supportive ways of speaking to oneself. One example in the materials is, “I am smart and can make my own decisions,” inviting participants to notice and choose their self-talk intentionally."],
  ["เชื่อมโยงกับแนวคิด Positive Emotion ใน PERMA และ Positive Self-Talk ตามเอกสารโครงการ", "Connects with PERMA's Positive Emotion element and positive self-talk, as described in the project materials."],
  ["ชวนสำรวจและสร้างเป้าหมายที่ชัดเจน", "Explore and develop clear goals."],
  ["ใช้เขียนทบทวนตัวตน จุดแข็ง และคุณค่าของตัวเอง", "Write reflections on identity, strengths, and personal values."],
  ["ใช้ฝึก Positive Self-Talk และสร้างอารมณ์เชิงบวก", "Practice positive self-talk and encourage positive emotions."],
  ["กิจกรรมทั้งสามส่วนวางเป็นเส้นทางจากการกำหนดทิศทาง ไปสู่การมองเห็นตัวเอง และการดูแลบทสนทนาภายใน", "The three activities form a path from setting direction to understanding oneself and nurturing inner dialogue."],
  ["เอกสารนำเสนอประเด็นเรื่องนักศึกษาที่ไม่มีเป้าหมายชัดเจน รู้สึกไม่มีคุณค่า หรือจมอยู่กับปัญหาและอารมณ์ พร้อมอ้างตัวเลขนักศึกษาซิ่วในระบบ TCAS66 จำนวน 34,662 คน ตัวเลขนี้เป็นข้อมูลตามสไลด์นำเสนอ ไม่ใช่สถิติที่ตรวจสอบเพิ่มเติมในหน้านี้", "The presentation discusses students who lack clear goals, feel a diminished sense of self-worth, or feel overwhelmed by problems and emotions. It cites 34,662 students changing their study plans in TCAS66; this figure is from the presentation and has not been independently verified on this page."],
  ["SAY เป็นชุดกิจกรรมเพื่อการสะท้อนตัวเองและการเรียนรู้ ไม่ใช่การรักษา หรือเครื่องมือวินิจฉัยสุขภาพจิต หากผู้เข้าร่วมกำลังทุกข์ใจมาก ควรติดต่อ ผู้เชี่ยวชาญหรือบริการช่วยเหลือที่เหมาะสม", "SAY is a self-reflection and learning toolkit, not a treatment or mental-health diagnostic tool. Participants experiencing significant distress should contact a qualified professional or an appropriate support service."],
  ["กรอบแนวคิด", "Concept framework"],
  ["ข้อมูลผู้ใช้:", "User data:"],
  ["ประวัติซื้อและค้นหา การคลิก คะแนนหรือรีวิว และข้อมูลประชากร", "Purchase and search history, clicks, ratings or reviews, and demographic information."],
  ["ข้อมูลผลิตภัณฑ์:", "Product data:"],
  ["หมวดหมู่ คุณลักษณะ สี ขนาด วัสดุ ราคา รีวิว และคะแนนสินค้า", "Categories, attributes, colors, sizes, materials, prices, reviews, and product ratings."],
  ["ข้อมูลปฏิสัมพันธ์:", "Interaction data:"],
  ["การคลิกดูสินค้า การเข้าชม การเพิ่มลงตะกร้า และการซื้อ", "Product clicks, visits, add-to-cart events, and purchases."],
  ["ข้อมูลบริบท:", "Context data:"],
  ["เวลา สถานที่ และอุปกรณ์ที่ใช้ เพื่อช่วยปรับคำแนะนำตามสถานการณ์", "Time, location, and device, to help tailor recommendations to the situation."],
  ["เอกสารอธิบายโมเดลแบบ Stacked Generalization ที่นำผลจากวิธีแนะนำหลายแบบ มาประกอบกัน เพื่อเพิ่มความเกี่ยวข้องของสินค้าที่แสดงต่อผู้ใช้", "The materials describe a stacked generalization model that combines several recommendation methods to make displayed products more relevant to users."],
  ["ใช้คุณลักษณะสินค้าและความสนใจของผู้ใช้ โดยระบุ CNNs และ LSTM ในเอกสาร", "Uses product features and user interests; the materials mention CNNs and LSTMs."],
  ["ใช้ Cosine Similarity เพื่อค้นหาผู้ใช้ที่มีรูปแบบความสนใจใกล้กัน", "Uses cosine similarity to find users with similar interest patterns."],
  ["ใช้ Matrix Factorization เพื่อค้นหาความสัมพันธ์ระหว่างสินค้า", "Uses matrix factorization to identify relationships between products."],
  ["การรวมหลายชั้นมีเป้าหมายให้ระบบใช้ได้ทั้งข้อมูลคุณลักษณะสินค้าและรูปแบบ ปฏิสัมพันธ์ที่เกิดขึ้นระหว่างผู้ใช้กับสินค้า", "The layered approach aims to use both product-feature data and user–product interaction patterns."],
  ["แนวทางในเอกสารเริ่มจากสำรวจข้อมูลและสถิติเบื้องต้น ตรวจค่าที่หายไป ทำให้รูปแบบข้อมูลสอดคล้องกัน และตรวจข้อมูลผิดปกติ", "The documented approach begins with data exploration and basic statistics, checking for missing values, standardizing formats, and identifying anomalies."],
  ["จัดการ missing values ด้วยการลบหรือแทนค่าตามความเหมาะสมของข้อมูล", "Handle missing values by removing or imputing them, as appropriate for the data."],
  ["ปรับหน่วยและรูปแบบให้เป็นมาตรฐาน รวมถึงทำ Normalization หรือ Standardization", "Standardize units and formats, including normalization or standardization."],
  ["แปลงข้อมูลหมวดหมู่ด้วย Label Encoding", "Convert categorical data using label encoding."],
  ["เลือกหรือลดจำนวนคุณลักษณะ โดยเอกสารยกตัวอย่าง PCA", "Select or reduce features; the materials give PCA as an example."],
  ["แบ่งข้อมูลตัวอย่างเป็นชุดฝึกและชุดทดสอบ โดยระบุสัดส่วน 70/30 ในแนวทางหนึ่ง", "Split the sample data into training and test sets; one approach specifies a 70/30 split."],
  ["รายการเหล่านี้สรุปขั้นตอนที่เอกสารเสนอ ไม่ได้ยืนยันว่าทุกวิธีถูกใช้กับทุกโมเดล", "These items summarize proposed steps and do not confirm that every method was used for every model."],
  ["NocNoc Room เป็นแนวคิดหน้าห้องตัวอย่างที่จัดวางเฟอร์นิเจอร์เป็นฉาก 3D พร้อมแสดงสินค้าที่แนะนำในบริบทของห้อง ผู้ใช้จึงสำรวจทั้งตัวสินค้าและภาพรวม การตกแต่ง แทนการดูรายการสินค้าแบบแยกชิ้นเพียงอย่างเดียว", "NocNoc Room is a virtual showroom concept that arranges furniture in a 3D scene and presents recommendations in a room context. Users can explore both individual products and the overall design instead of viewing isolated listings."],
  ["ผลิตภัณฑ์ยังเสนอการแสดงคำแนะนำในฟีด และแนวคิดบริการออกแบบห้องเสมือน ตามความสนใจของลูกค้า", "The product also proposes recommendations in a feed and virtual-room design services tailored to customer interests."],
  ["นำเสนอสินค้าให้ตรงกับความสนใจและงบประมาณของผู้ใช้มากขึ้น", "Present products that better match users' interests and budgets."],
  ["ปรับปรุงประสบการณ์และความพึงพอใจในการค้นหาสินค้า", "Improve the product-discovery experience and customer satisfaction."],
  ["สนับสนุนการซื้อซ้ำและลดการละทิ้งตะกร้าสินค้า", "Encourage repeat purchases and reduce cart abandonment."],
  ["ติดตาม Click-through Rate, Conversion Rate และ Average Order Value", "Track click-through rate, conversion rate, and average order value."],
  ["วิเคราะห์กลุ่มลูกค้าเพื่อพัฒนาการตลาดและข้อเสนอเฉพาะบุคคล", "Analyze customer segments to improve marketing and personalized offers."],
  ["โฆษณา Native และ Targeted ที่เกี่ยวข้องกับความสนใจด้านบ้านและการตกแต่ง", "Native and targeted advertising related to home and interior-design interests."],
  ["Affiliate Marketing และความร่วมมือกับร้านค้าออนไลน์", "Affiliate marketing and partnerships with online retailers."],
  ["Subscription หรือ Membership สำหรับฟีเจอร์และสิทธิประโยชน์เพิ่มเติม", "Subscriptions or memberships for additional features and benefits."],
  ["บริการออกแบบห้องเสมือนและคำแนะนำการจัดห้องเฉพาะบุคคล", "Virtual-room design services and personalized room-planning advice."],
  ["เป็นแนวคิดทางธุรกิจที่ระบุในเอกสาร ไม่ใช่การยืนยันว่าเปิดให้บริการแล้ว", "These are business concepts described in the materials, not confirmation of launched services."],
  ["หน้าโครงการนี้สรุปแนวคิด โมเดลแนะนำสินค้า ประเภทข้อมูล และขั้นตอนที่ระบุใน NocNoc.docx เอกสารไม่ได้ให้ตัวเลขผลการทดสอบโมเดลหรือ URL สำหรับทดลองใช้งาน จึงไม่ได้กล่าวอ้างถึงความแม่นยำหรือสถานะการเปิดใช้ระบบจริง", "This page summarizes the concept, recommendation model, data types, and process described in NocNoc.docx. The document provides no model-test results or demo URL, so no claims are made about accuracy or live deployment."],
  ["การใช้ข้อมูลประชากร สถานที่ และพฤติกรรมในระบบแนะนำควรออกแบบให้เก็บเท่าที่จำเป็น โปร่งใสต่อผู้ใช้ และมีการคุ้มครองข้อมูลส่วนบุคคลอย่างเหมาะสม", "Recommendation systems using demographic, location, or behavioral data should collect only what is needed, be transparent with users, and protect personal information appropriately."],
  ["สรุปสิ่งที่โจทย์ให้มาและระบุคำถามที่ต้องหาคำตอบ", "Summarize the challenge and identify the questions to answer."],
  ["ขอให้ AI ช่วยอธิบายแนวคิดหรือคำศัพท์ที่ยังไม่คุ้น", "Ask AI to explain unfamiliar concepts or terminology."],
  ["แบ่งปัญหาเป็นขั้นตอนย่อย แทนการขอคำตอบกว้าง ๆ ในครั้งเดียว", "Break the problem into smaller steps instead of asking for a broad answer all at once."],
  ["ใช้ข้อเสนอแนะเพื่อกำหนดสิ่งที่จะตรวจสอบต่อในโจทย์", "Use suggestions to decide what to investigate next in the challenge."],
  ["ตรวจสอบก่อนเชื่อคำตอบ", "Verify before trusting an answer"],
  ["คำตอบจาก AI เป็นเพียงข้อเสนอสำหรับช่วยคิด ไม่ใช่หลักฐานยืนยันว่าแนวทางนั้นถูกต้อง จึงต้องเทียบกับข้อมูลและเงื่อนไขที่โจทย์ให้ ทดลองตรวจสอบในขอบเขตของกิจกรรม และยืนยันว่า flag ที่พบตรงตามรูปแบบที่กำหนด", "AI responses are suggestions to support reasoning, not proof that an approach is correct. Compare them with the challenge information and constraints, test within the activity's scope, and confirm that any flag matches the required format."],
  ["ฝึกเขียน Prompt ให้มีบริบท เป้าหมาย และคำถามที่ชัดเจน", "Practice writing prompts with clear context, goals, and questions."],
  ["เรียนรู้การใช้ AI เพื่อช่วยจัดระบบความคิดและสำรวจแนวทางแก้โจทย์", "Learn to use AI to organize ideas and explore possible solutions."],
  ["เห็นความสำคัญของการตรวจสอบคำตอบและไม่พึ่งพาผลลัพธ์จาก AI โดยตรง", "Recognize the importance of verifying answers rather than relying directly on AI output."],
  ["ได้ฝึกเชื่อมการใช้เครื่องมือ AI เข้ากับการวิเคราะห์ปัญหาแบบเป็นขั้นตอน", "Practice combining AI tools with a structured approach to problem analysis."],
  ["ความท้าทายคือการให้ข้อมูลกับ AI ในระดับที่พอดี ถ้าบริบทไม่ครบ คำตอบอาจกว้างหรือไม่ตรงโจทย์ และถ้ารับคำแนะนำโดยไม่ตรวจสอบ ก็อาจเสียเวลาไปกับสมมติฐานที่ผิด", "The challenge is providing enough context to the AI. Incomplete context can lead to broad or irrelevant answers, while accepting suggestions without checking them can waste time on incorrect assumptions."],
  ["ครั้งต่อไปจะฝึกแยกโจทย์เป็นคำถามย่อย ให้ข้อมูลที่จำเป็นโดยไม่เปิดเผยข้อมูลอ่อนไหว ตรวจสอบแต่ละข้อเสนอด้วยหลักฐานจากโจทย์ และจดบันทึกว่า Prompt แบบใดช่วยให้คิดต่อได้จริง", "Next time, I will break challenges into smaller questions, provide necessary context without exposing sensitive information, verify each suggestion against the challenge evidence, and note which prompts genuinely help."],
  ["แนวคิด", "Concept"],
  ["คนรุ่นใหม่จำนวนหนึ่งมองว่าประกันภัยซับซ้อน ไกลตัว หรือไม่จำเป็น ขณะที่การสื่อสารแบบเดิมมักมีศัพท์เฉพาะและรายละเอียดมาก ทำให้เข้าใจเงื่อนไข เปรียบเทียบแผน และเห็นความสำคัญของการวางแผนรับมือความเสี่ยงได้ยาก", "Some young people see insurance as complicated, irrelevant, or unnecessary. Traditional communications often use specialized terms and extensive detail, making it hard to understand conditions, compare plans, and recognize the value of risk planning."],
  ["แนวคิดนี้จึงมุ่งเปลี่ยนเนื้อหาที่เข้าใจยากให้เป็นประสบการณ์แบบมีส่วนร่วม ให้ผู้เล่นได้เห็นผลของการตัดสินใจในสถานการณ์จำลอง แทนการเรียนรู้จากข้อมูล ที่เป็นนามธรรมเพียงอย่างเดียว", "The concept turns difficult material into an interactive experience where players see the consequences of decisions in simulated scenarios instead of learning only from abstract information."],
  ["ผู้เล่นดำเนินเรื่องผ่านเหตุการณ์ในชีวิตประจำวันหรือเหตุการณ์ไม่คาดฝัน เช่น อุบัติเหตุ ภัยธรรมชาติ การเจ็บป่วย หรือความเสียหายต่อทรัพย์สิน จากนั้นเลือกวิธีรับมือและประเภทประกันภายใต้เงื่อนไข เช่น งบประมาณจำกัด หรือข้อเสนอที่แตกต่างกัน", "Players encounter everyday or unexpected events—such as accidents, natural disasters, illness, or property damage—and choose how to respond and what insurance to consider under constraints such as limited budgets or different offers."],
  ["เป็นเกมจำลองสถานการณ์แบบมีเรื่องราวและการตัดสินใจที่ส่งผลต่อเหตุการณ์ถัดไป", "A story-driven simulation game where decisions affect what happens next."],
  ["มีภารกิจเกี่ยวกับการจัดการความเสี่ยง เช่น เลือกประกันสุขภาพหรือประกันทรัพย์สิน", "Includes risk-management tasks, such as choosing health or property insurance."],
  ["แสดงผลของทางเลือก ทั้งกรณีเกิดและไม่เกิดเหตุการณ์ความเสี่ยง เพื่อให้เห็นแนวคิดเรื่องเบี้ยและความคุ้มครอง", "Shows outcomes both with and without a risk event to illustrate premiums and coverage."],
  ["ออกแบบให้เรียนรู้เรื่องประกันผ่านการเล่น โดยไม่ทำให้ประสบการณ์รู้สึกเหมือนบทเรียนที่ซับซ้อน", "Designed to teach insurance through play rather than make the experience feel like a complex lesson."],
  ["แนวคิดเสนอให้สร้างสถานการณ์ให้เหมาะกับข้อมูลและบริบทของผู้เล่น เช่น อายุ อาชีพ สุขภาพ สถานะครอบครัว และสถานการณ์ทางการเงิน เพื่อให้โจทย์มีความเกี่ยวข้อง และช่วยฝึกคิดเรื่องการจัดการความเสี่ยงในบริบทที่แตกต่างกัน", "The concept proposes tailoring scenarios to a player's context—such as age, occupation, health, family status, and financial situation—so challenges are relevant and build risk-management skills across different circumstances."],
  ["การตัดสินใจและความชอบระหว่างเล่นอาจนำมาใช้ปรับความท้าทายและคำแนะนำ ให้เหมาะกับผู้เล่นมากขึ้น ทั้งนี้ข้อมูลดังกล่าวเป็นส่วนหนึ่งของแนวคิดในเอกสาร ไม่ใช่การยืนยันว่ามีระบบเก็บหรือประมวลผลข้อมูลผู้ใช้จริง", "In-game decisions and preferences could help tailor challenges and guidance. This is part of the documented concept, not confirmation that a system currently collects or processes user data."],
  ["ใช้เป็นแนวคิดในการสร้างหรือปรับสถานการณ์จำลองให้เข้ากับบริบทของผู้เล่น และช่วยนำเสนอคำแนะนำเกี่ยวกับการจัดการความเสี่ยงกับประเภทประกันที่เกี่ยวข้อง", "Proposed for creating or adapting scenarios to a player's context and presenting relevant risk-management and insurance guidance."],
  ["วิเคราะห์รูปแบบการตัดสินใจ เพื่อปรับเนื้อหาและระดับความท้าทาย รวมถึงสนับสนุนการแนะนำทางเลือกในสถานการณ์ที่มีหลายปัจจัย", "Analyze decision patterns to adapt content and difficulty and support recommendations in situations with multiple factors."],
  ["วิเคราะห์ผลการเล่นและนำเสนอข้อมูลความเสี่ยงในรูปแบบที่เข้าใจง่าย เช่น กราฟหรือภาพเปรียบเทียบผลกระทบของการมีและไม่มีความคุ้มครอง", "Analyze gameplay and present risk information clearly, for example with charts comparing outcomes with and without coverage."],
  ["ช่วยให้ผู้เล่นเข้าใจความเสี่ยงในชีวิตและเห็นความสำคัญของการวางแผนล่วงหน้า", "Help players understand everyday risks and the importance of planning ahead."],
  ["ทำให้แนวคิดเรื่องประกันภัยเข้าถึงคนรุ่นใหม่ผ่านเกมและเทคโนโลยีที่คุ้นเคย", "Make insurance concepts more accessible to young people through familiar games and technology."],
  ["ช่วยให้เห็นผลลัพธ์ของการตัดสินใจด้านความคุ้มครองในสถานการณ์จำลอง", "Show the consequences of coverage decisions in simulated situations."],
  ["เปิดโอกาสให้ธุรกิจประกันภัยสื่อสารกับกลุ่มผู้บริโภครุ่นใหม่ผ่านประสบการณ์ที่มีส่วนร่วมมากขึ้น", "Give insurance businesses a more engaging way to communicate with younger consumers."],
  ["รายละเอียดหน้านี้สรุปจากเอกสารแนวคิดที่ให้มา ซึ่งอธิบายรูปแบบเกมและแนวทาง การประยุกต์ใช้ AI, ML และ Data Science ในระดับข้อเสนอ ไม่ได้ระบุขั้นตอน การพัฒนาระบบจริงหรือผลการทดสอบ จึงนำเสนอเป็นแนวคิดนวัตกรรม ไม่ใช่ ฟีเจอร์ที่ยืนยันว่ามีการสร้างและเปิดใช้งานแล้ว", "This page summarizes a concept document describing a game format and proposed uses of AI, ML, and Data Science. It does not specify actual system-development steps or test results, so these are presented as proposals rather than confirmed, launched features."],
  ["ชื่อผลงานบนหน้าปกเอกสารคือ “Secured Who” แต่ในเนื้อหามีชื่อ “Secured When” ปรากฏด้วย หน้านี้อ้างอิงชื่อบนหน้าปก", "The document cover names the project “Secured Who,” while “Secured When” also appears in its contents. This page uses the title shown on the cover."],
  ["เกมมีวัตถุประสงค์เพื่อการเรียนรู้และจำลองสถานการณ์ ไม่ใช่คำแนะนำด้านการเงิน หรือการเสนอขายประกัน ผู้ใช้ควรตรวจสอบรายละเอียดกรมธรรม์และปรึกษาผู้เชี่ยวชาญก่อนตัดสินใจ", "The game is for learning and simulation, not financial advice or an insurance offer. Review policy details and consult a qualified professional before making decisions."],
  ["เปิดเมนู", "Open menu"],
  ["อบรม OSCP", "OSCP training"],
  ["เปิด Repository ↗", "Open Repository ↗"],
  ["เกมสืบสวนแนว Analog Horror ที่ทุกบันทึกซ่อนสัญญาณปริศนาซึ่งไม่ควรมีอยู่", "An Analog Horror investigation game where every log hides a mysterious signal that should not exist."],
  ["3–7 พฤศจิกายน 2568", "November 3–7, 2025"],
  ["สรุป:", "Summary:"],
  ["การประเมินที่มีคุณค่าต้องอธิบายข้อค้นพบ ผลกระทบ และแนวทางแก้ไขให้ชัดเจน เพื่อให้เจ้าของระบบนำไปปรับปรุงความปลอดภัยได้", "A useful assessment clearly explains findings, their impact, and remediation steps so system owners can improve security."],
  ["ตัวแทนมหาวิทยาลัย · CTF", "University representative · CTF"],
  ["The team reviewed ASEAN and Thailand context against SDGs 11 and 13, including urban growth, land use, housing, and disaster impacts. The proposal describes collecting regional and community-management data, analyzing it, and using graphs to make connected challenges easier to interpret.", "ทีมศึกษาบริบทของอาเซียนและประเทศไทยตามเป้าหมาย SDG 11 และ 13 ครอบคลุมการขยายตัวของเมือง การใช้ที่ดิน ที่อยู่อาศัย และผลกระทบจากภัยพิบัติ ข้อเสนอนี้กล่าวถึงการรวบรวมและวิเคราะห์ข้อมูลระดับภูมิภาคและการจัดการชุมชน พร้อมนำเสนอด้วยกราฟเพื่อช่วยให้เห็นความเชื่อมโยงของปัญหา"],
  ["Urban expansion can put pressure on housing, transport, public services, and green space.", "การขยายตัวของเมืองอาจเพิ่มแรงกดดันต่อที่อยู่อาศัย การเดินทาง บริการสาธารณะ และพื้นที่สีเขียว"],
  ["Waste and air or water pollution create risks for local environments and public health.", "ขยะและมลพิษทางอากาศหรือน้ำสร้างความเสี่ยงต่อสิ่งแวดล้อมในท้องถิ่นและสุขภาพของประชาชน"],
  ["Limited budgets and inefficient or opaque spending can make local services harder to maintain.", "งบประมาณที่จำกัดและการใช้จ่ายที่ไม่มีประสิทธิภาพหรือไม่โปร่งใสทำให้ดูแลบริการในท้องถิ่นได้ยากขึ้น"],
  ["When residents have little input into decisions, plans may not reflect community needs.", "เมื่อผู้อยู่อาศัยมีส่วนร่วมในการตัดสินใจน้อย แผนงานอาจไม่สอดคล้องกับความต้องการของชุมชน"],
  ["Climate-related floods, droughts, and other hazards affect safety, livelihoods, and local resilience.", "น้ำท่วม ภัยแล้ง และภัยอื่น ๆ ที่เกี่ยวข้องกับสภาพภูมิอากาศส่งผลต่อความปลอดภัย การดำรงชีพ และความสามารถในการฟื้นตัวของชุมชน"],
  ["The document cites United Nations data sources, including UN-Habitat and UNISDR, for indicators related to land use, housing, and disaster impacts.", "เอกสารอ้างอิงแหล่งข้อมูลของสหประชาชาติ เช่น UN-Habitat และ UNISDR สำหรับตัวชี้วัดด้านการใช้ที่ดิน ที่อยู่อาศัย และผลกระทบจากภัยพิบัติ"],
  ["Residents can propose or amend community policies during a designated period. The concept keeps a record for each policy session and provides online discussion and video meetings to support deliberation and voting.", "ผู้อยู่อาศัยสามารถเสนอหรือแก้ไขนโยบายชุมชนในช่วงเวลาที่กำหนด แนวคิดนี้บันทึกการประชุมด้านนโยบายแต่ละครั้ง และมีพื้นที่อภิปรายออนไลน์กับการประชุมทางวิดีโอเพื่อสนับสนุนการพิจารณาและลงคะแนน"],
  ["The goal is to make local planning more participatory, transparent, and aligned with the priorities of people who live in the community.", "เป้าหมายคือทำให้การวางแผนในท้องถิ่นเปิดให้มีส่วนร่วม โปร่งใส และสอดคล้องกับสิ่งที่ผู้อยู่อาศัยให้ความสำคัญ"],
  ["Shared online spaces give members a way to ask questions, exchange ideas, and support one another through public chat rooms, private messages, group chats, and video calls.", "พื้นที่ออนไลน์ส่วนกลางเปิดให้สมาชิกถามคำถาม แลกเปลี่ยนแนวคิด และช่วยเหลือกันผ่านห้องแชตสาธารณะ ข้อความส่วนตัว แชตกลุ่ม และวิดีโอคอล"],
  ["Communities can also organize activities such as training sessions, discussions, and competitions, while the broader vision connects neighboring communities for collaboration and mutual support.", "ชุมชนยังสามารถจัดกิจกรรม เช่น การอบรม การอภิปราย และการแข่งขัน โดยแนวคิดในภาพรวมมุ่งเชื่อมชุมชนใกล้เคียงเพื่อร่วมมือและสนับสนุนกัน"],
  ["Members earn points for activities such as recycling and saving energy. The proposal suggests using points toward shared community utilities, encouraging collective environmental action.", "สมาชิกสะสมคะแนนจากกิจกรรม เช่น การรีไซเคิลและการประหยัดพลังงาน ข้อเสนอแนะให้ใช้คะแนนกับสาธารณูปโภคส่วนรวม เพื่อส่งเสริมการดูแลสิ่งแวดล้อมร่วมกัน"],
  ["A community ranking can compare accumulated points and motivate communities to improve their environmental performance, starting with local participation and potentially growing to wider regional comparisons.", "ตารางอันดับชุมชนช่วยเปรียบเทียบคะแนนสะสมและกระตุ้นให้ชุมชนพัฒนาผลงานด้านสิ่งแวดล้อม โดยเริ่มจากการมีส่วนร่วมในท้องถิ่นและอาจขยายไปสู่การเปรียบเทียบระดับภูมิภาค"],
  ["The proposed notification feature shares detailed alerts about local emergencies so residents can assess whether they may be in a hazardous area and prepare to respond.", "ฟีเจอร์แจ้งเตือนที่เสนอจะแชร์ข้อมูลเหตุฉุกเฉินในพื้นที่ เพื่อให้ผู้อยู่อาศัยประเมินว่าตนอาจอยู่ในบริเวณอันตรายหรือไม่และเตรียมรับมือได้"],
  ["Community maps show homes, roads, canals, and other areas. In an emergency, the concept includes identifying a faster route to a safe area. Maps can also support planning discussions, commerce, and information about public services.", "แผนที่ชุมชนแสดงบ้าน ถนน คลอง และพื้นที่อื่น ๆ ในกรณีฉุกเฉิน แนวคิดนี้รวมถึงการค้นหาเส้นทางไปยังพื้นที่ปลอดภัยที่รวดเร็วกว่า และยังใช้แผนที่ประกอบการวางแผน การค้า และการค้นหาข้อมูลบริการสาธารณะได้"],
  ["residents list and swap unused goods, with item details and a location for arranging an exchange.", "ผู้อยู่อาศัยลงรายการและแลกเปลี่ยนสิ่งของที่ไม่ได้ใช้ พร้อมรายละเอียดสินค้าและสถานที่นัดหมาย"],
  ["members list goods for sale and purchase items from others in the community.", "สมาชิกลงขายสินค้าและซื้อสิ่งของจากผู้อื่นในชุมชน"],
  ["accumulated points may provide discounts on purchases.", "คะแนนสะสมอาจนำไปใช้เป็นส่วนลดในการซื้อสินค้า"],
  ["community products can support local entrepreneurs and strengthen trust and relationships.", "สินค้าในชุมชนช่วยสนับสนุนผู้ประกอบการท้องถิ่นและเสริมสร้างความไว้วางใจกับความสัมพันธ์"],
  ["Reuse and exchange can also reduce waste by giving unused items a second life.", "การนำกลับมาใช้ซ้ำและการแลกเปลี่ยนช่วยลดขยะด้วยการต่ออายุการใช้งานของสิ่งของ"],
  ["Gather information on ASEAN Community Blueprints 2025, SDGs 11 and 13, and community management across ASEAN. Analyze the data and present relevant patterns in clear graphs to identify connected problems and opportunities.", "รวบรวมข้อมูล ASEAN Community Blueprints 2025 เป้าหมาย SDG 11 และ 13 และการจัดการชุมชนทั่วอาเซียน จากนั้นวิเคราะห์และนำเสนอรูปแบบที่เกี่ยวข้องด้วยกราฟที่เข้าใจง่าย เพื่อค้นหาปัญหาและโอกาสที่เชื่อมโยงกัน"],
  ["Plan an application around collaborative policy decisions, community maps, notifications, environmental participation, local commerce, and online spaces.", "วางแผนแอปพลิเคชันที่ครอบคลุมการตัดสินใจด้านนโยบายร่วมกัน แผนที่ชุมชน การแจ้งเตือน การมีส่วนร่วมด้านสิ่งแวดล้อม การค้าในท้องถิ่น และพื้นที่ออนไลน์"],
  ["Test a demo with a small number of communities, gather feedback from actual use, and improve the concept before seeking partners and sponsors.", "ทดลองต้นแบบกับชุมชนจำนวนไม่มาก เก็บข้อเสนอแนะจากการใช้งานจริง และปรับปรุงแนวคิดก่อนหาพันธมิตรและผู้สนับสนุน"],
  ["The proposal envisions working with partners and provinces to expand adoption, first across communities nationally and potentially across ASEAN.", "ข้อเสนอวางภาพการทำงานร่วมกับพันธมิตรและจังหวัดเพื่อขยายการใช้งานไปยังชุมชนทั่วประเทศ และอาจต่อยอดไปทั่วอาเซียน"],
  ["Help development projects better reflect community needs and support sustainability.", "ช่วยให้โครงการพัฒนาตอบโจทย์ความต้องการของชุมชนและสนับสนุนความยั่งยืน"],
  ["Increase transparency and accountability in local decision-making.", "เพิ่มความโปร่งใสและความรับผิดชอบในการตัดสินใจระดับท้องถิ่น"],
  ["Build understanding, trust, and stronger relationships among community members.", "สร้างความเข้าใจ ความไว้วางใจ และความสัมพันธ์ที่แน่นแฟ้นระหว่างสมาชิกชุมชน"],
  ["Broaden opportunities for participation and help reduce barriers to equality.", "เพิ่มโอกาสการมีส่วนร่วมและช่วยลดอุปสรรคต่อความเสมอภาค"],
  ["Strengthen community capacity to address problems and manage shared resources.", "เสริมศักยภาพชุมชนในการแก้ปัญหาและจัดการทรัพยากรส่วนรวม"],
  ["The attached Thailand Team Hyphen document describes a proposal and application concept. It includes a reference to a SAP Build demo video, but does not provide a public demo URL in the supplied document. Features and development steps on this page therefore describe the proposal and should not be read as confirmation that a complete production platform is live.", "เอกสาร Thailand Team Hyphen ที่แนบมาอธิบายข้อเสนอและแนวคิดแอปพลิเคชัน โดยอ้างถึงวิดีโอตัวอย่าง SAP Build แต่ไม่ได้ให้ URL สาธารณะสำหรับทดลองใช้ ดังนั้นฟีเจอร์และขั้นตอนพัฒนาในหน้านี้จึงเป็นส่วนหนึ่งของข้อเสนอ ไม่ใช่การยืนยันว่าแพลตฟอร์มพร้อมใช้งานจริงแล้ว"],
  ["Data exploration and visual analysis inform the proposal’s problem framing; the recommended application then focuses on community participation, sustainability, local commerce, and disaster readiness.", "การสำรวจข้อมูลและการวิเคราะห์ด้วยภาพช่วยกำหนดกรอบปัญหาของข้อเสนอ ส่วนแอปพลิเคชันที่แนะนำมุ่งเน้นการมีส่วนร่วมของชุมชน ความยั่งยืน การค้าในท้องถิ่น และการเตรียมพร้อมรับมือภัยพิบัติ"],
  ["Innovation transforms test preparation into an exciting RPG adventure. With AI-powered learning, competitive guilds, and gamification, it is poised to disrupt the EdTech space and expand across Southeast Asia.", "นวัตกรรมนี้เปลี่ยนการเตรียมสอบให้เป็นการผจญภัย RPG ที่น่าตื่นเต้น ผสานการเรียนรู้ด้วย AI การแข่งขันระหว่างกิลด์ และเกมมิฟิเคชัน พร้อมสร้างความเปลี่ยนแปลงในวงการ EdTech และขยายไปทั่วเอเชียตะวันออกเฉียงใต้"],
  ["Turn startup ideas into AI-shaped ventures, test them in a 3D market, and explore community support with PayPal Sandbox.", "เปลี่ยนไอเดียสตาร์ตอัปให้เป็นธุรกิจที่ขับเคลื่อนด้วย AI ทดลองในตลาด 3D และสำรวจการสนับสนุนจากชุมชนผ่าน PayPal Sandbox"],
  ["Connecting payment events to a game loop also needed clear boundaries: Sandbox contributions do not buy ownership or promise a return, and crisis-event rewards are visual only.", "การเชื่อมเหตุการณ์การชำระเงินเข้ากับระบบเกมต้องกำหนดขอบเขตให้ชัดเจนด้วย: การสนับสนุนผ่าน Sandbox ไม่ได้ซื้อสิทธิ์ความเป็นเจ้าของหรือรับประกันผลตอบแทน และรางวัลจากเหตุการณ์วิกฤตเป็นเพียงภาพจำลอง"],
  ["Students can struggle to stay motivated while studying and preparing for exams. Traditional learning systems may feel repetitive, offer limited engagement, and provide few ways to adapt to different learning needs.", "นักเรียนอาจรักษาแรงจูงใจระหว่างเรียนและเตรียมสอบได้ยาก ระบบการเรียนแบบเดิมอาจซ้ำซาก มีส่วนร่วมได้น้อย และปรับให้เหมาะกับความต้องการในการเรียนรู้ที่แตกต่างกันได้จำกัด"],
  ["It can also be difficult to find clear information about university faculties and career paths, making it harder for students to choose goals and connect their preparation to a future direction. Learnscape proposes a more immersive and competitive way to make exam practice feel purposeful.", "การค้นหาข้อมูลที่ชัดเจนเกี่ยวกับคณะและเส้นทางอาชีพก็อาจทำได้ยาก ทำให้นักเรียนตั้งเป้าหมายและเชื่อมโยงการเตรียมสอบกับอนาคตได้ลำบาก Learnscape เสนอวิธีฝึกสอบที่สมจริงและมีการแข่งขันมากขึ้น เพื่อให้การเตรียมสอบมีเป้าหมาย"],
  ["choose a target university and major to tailor learning challenges to a student’s goals.", "เลือกมหาวิทยาลัยและสาขาที่ตั้งเป้าหมาย เพื่อปรับโจทย์การเรียนให้เหมาะกับเป้าหมายของนักเรียน"],
  ["complete quizzes and academic challenges to progress through the game.", "ทำแบบทดสอบและภารกิจทางวิชาการเพื่อพัฒนาไปในเกม"],
  ["solve academic problems to earn points, items, XP, and rewards.", "แก้โจทย์ทางวิชาการเพื่อรับคะแนน ไอเทม XP และรางวัล"],
  ["take single-player simulated entrance exams, with rewards for passing.", "ทำข้อสอบจำลองเข้ามหาวิทยาลัยแบบผู้เล่นคนเดียว พร้อมรับรางวัลเมื่อสอบผ่าน"],
  ["team up to work through challenging academic concepts.", "ร่วมทีมกันทำความเข้าใจแนวคิดทางวิชาการที่ท้าทาย"],
  ["The Guild system lets students join study communities and take on RPG-inspired roles such as Warrior or Mage. Guilds can represent study groups or faculties, giving learners a way to discuss topics, practice together, and build a sense of community.", "ระบบกิลด์ช่วยให้นักเรียนเข้าร่วมชุมชนการเรียนและรับบทบาทที่ได้แรงบันดาลใจจาก RPG เช่น Warrior หรือ Mage กิลด์อาจเป็นตัวแทนของกลุ่มติวหรือคณะ เปิดโอกาสให้ผู้เรียนอภิปรายหัวข้อ ฝึกฝนร่วมกัน และสร้างความรู้สึกเป็นชุมชน"],
  ["Guild Wars, leaderboards, and rankings add friendly competition based on learning progress and participation. These mechanics are intended to encourage consistency and peer-supported learning—not replace the learning itself.", "Guild Wars กระดานผู้นำ และตารางอันดับเพิ่มการแข่งขันอย่างเป็นมิตร โดยอิงจากความก้าวหน้าและการมีส่วนร่วม กลไกเหล่านี้มีเป้าหมายเพื่อส่งเสริมความสม่ำเสมอและการเรียนรู้ที่เพื่อนช่วยสนับสนุน ไม่ใช่เพื่อแทนที่การเรียนรู้"],
  ["AI-powered learning is intended to adapt content to a learner’s performance and study habits. Data-driven learning paths use interactions and progress to personalize the next challenges and help students focus their preparation.", "การเรียนรู้ที่ขับเคลื่อนด้วย AI มีเป้าหมายเพื่อปรับเนื้อหาตามผลการเรียนและพฤติกรรมการเรียน เส้นทางการเรียนรู้ที่อิงข้อมูลใช้ปฏิสัมพันธ์และความก้าวหน้าเพื่อปรับภารกิจถัดไปให้เหมาะกับแต่ละคน และช่วยให้นักเรียนมุ่งเน้นการเตรียมสอบ"],
  ["The proposal describes these as core innovation goals; it does not specify the underlying AI models or establish that every adaptive feature is implemented in the prototype.", "ข้อเสนอระบุว่าสิ่งเหล่านี้เป็นเป้าหมายหลักด้านนวัตกรรม แต่ไม่ได้ระบุโมเดล AI ที่ใช้ หรือยืนยันว่าฟีเจอร์การปรับให้เหมาะกับผู้เรียนทั้งหมดมีอยู่ในต้นแบบ"],
  ["The primary audience in the proposal is Thai high school students aged 15–19. The document estimates a global online education market of $315B in 2024, 2 million potential users among Thai high school students, and over 20 million potential users across Southeast Asia.", "กลุ่มเป้าหมายหลักตามข้อเสนอคือนักเรียนมัธยมปลายในประเทศไทยอายุ 15–19 ปี เอกสารประเมินว่าตลาดการศึกษาออนไลน์ทั่วโลกมีมูลค่า 315 พันล้านดอลลาร์ในปี 2024 มีผู้ใช้ที่เป็นไปได้ 2 ล้านคนในกลุ่มนักเรียนมัธยมไทย และมากกว่า 20 ล้านคนทั่วเอเชียตะวันออกเฉียงใต้"],
  ["These are estimates cited in the proposal and should be treated as market assumptions, not independently verified audience or market measurements.", "ตัวเลขเหล่านี้เป็นค่าประมาณที่อ้างถึงในข้อเสนอ ควรพิจารณาเป็นสมมติฐานทางการตลาด ไม่ใช่ข้อมูลผู้ชมหรือตลาดที่ตรวจสอบยืนยันอย่างอิสระ"],
  ["free access with limited features, with optional premium content, rare items, and personalized study plans.", "เข้าใช้งานได้ฟรีพร้อมฟีเจอร์จำกัด และมีเนื้อหาพรีเมียม ไอเทมหายาก และแผนการเรียนเฉพาะบุคคลให้เลือกซื้อ"],
  ["individual plans for premium learning content, analytics, and exclusive challenges; institutional licenses for schools and tutoring centers.", "แผนรายบุคคลสำหรับเนื้อหาการเรียนพรีเมียม การวิเคราะห์ และภารกิจพิเศษ รวมถึงสิทธิ์ใช้งานสำหรับโรงเรียนและสถาบันกวดวิชา"],
  ["universities can sponsor faculty and study-path information; education brands can partner on relevant content.", "มหาวิทยาลัยสามารถสนับสนุนข้อมูลคณะและเส้นทางการเรียน ส่วนแบรนด์ด้านการศึกษาสามารถร่วมมือจัดทำเนื้อหาที่เกี่ยวข้อง"],
  ["optional virtual items, boosts, profile customization, and potential real-world educational benefits.", "ไอเทมเสมือน บูสต์ การปรับแต่งโปรไฟล์ และสิทธิประโยชน์ด้านการศึกษาในชีวิตจริงที่อาจมีเพิ่มเติม"],
  ["These revenue streams are business-model proposals from the document, not a statement that payments, subscriptions, or institutional partnerships are currently available.", "ช่องทางรายได้เหล่านี้เป็นข้อเสนอด้านโมเดลธุรกิจจากเอกสาร ไม่ได้หมายความว่ามีการเปิดให้ชำระเงิน สมัครสมาชิก หรือร่วมมือกับสถาบันแล้วในขณะนี้"],
  ["Combines RPG-style progression with university entrance exam preparation.", "ผสานความก้าวหน้าแบบ RPG เข้ากับการเตรียมสอบเข้ามหาวิทยาลัย"],
  ["Uses mock-test boss battles to make exam practice feel like a game challenge.", "ใช้การต่อสู้กับบอสในข้อสอบจำลองเพื่อเปลี่ยนการฝึกสอบให้เป็นภารกิจในเกม"],
  ["Builds community into learning through guilds, study groups, and competitive events.", "สร้างชุมชนการเรียนรู้ผ่านกิลด์ กลุ่มติว และกิจกรรมแข่งขัน"],
  ["Proposes AI-driven learning paths that adapt to student interactions and progress.", "เสนอเส้นทางการเรียนรู้ที่ขับเคลื่อนด้วย AI และปรับตามปฏิสัมพันธ์กับความก้าวหน้าของนักเรียน"],
  ["A Learnscape web prototype is available at the link above. The attached proposal describes a broader product vision and features; it does not provide a complete implementation inventory. The AI adaptation, multiplayer battles, institutional subscriptions, and other proposed capabilities should not be assumed to be live in the current prototype.", "มีต้นแบบเว็บไซต์ Learnscape ให้ทดลองผ่านลิงก์ด้านบน ข้อเสนอที่แนบมาอธิบายวิสัยทัศน์ผลิตภัณฑ์และฟีเจอร์ในภาพกว้าง แต่ไม่ได้แจกแจงสิ่งที่พัฒนาแล้วทั้งหมด จึงไม่ควรเข้าใจว่าการปรับการเรียนด้วย AI การต่อสู้แบบหลายผู้เล่น การสมัครสมาชิกสำหรับสถาบัน หรือความสามารถอื่นที่เสนอไว้มีอยู่ในต้นแบบปัจจุบันแล้ว"],
  ["The deck describes farmer history data covering 2558–2567 (2015–2024), including contract and actual cane deliveries, delivery ratios, prior funding, repayments, remaining debt, grades, assets, and achievement goals.", "เอกสารนำเสนอข้อมูลประวัติเกษตรกรช่วงปี 2558–2567 (2015–2024) ซึ่งรวมถึงปริมาณอ้อยตามสัญญาและที่ส่งจริง สัดส่วนการส่งมอบ เงินสนับสนุนเดิม การชำระคืน หนี้คงเหลือ เกรด ทรัพย์สิน และเป้าหมายผลผลิต"],
  ["Additional contextual features include El Niño and La Niña, inflation, imports and exports, average sugar prices, burnt cane, rainfall, cane area, and cane yield per field.", "ปัจจัยบริบทเพิ่มเติมประกอบด้วยเอลนีโญและลานีญา เงินเฟ้อ การนำเข้าและส่งออก ราคาอ้อยเฉลี่ย อ้อยไฟไหม้ ปริมาณฝน พื้นที่ปลูกอ้อย และผลผลิตอ้อยต่อแปลง"],
  ["The preparation work includes type changes and correcting grade calculations using rule-based criteria. Historical grade patterns and delivery continuity are examined for feature engineering.", "การเตรียมข้อมูลประกอบด้วยการปรับชนิดข้อมูลและแก้ไขการคำนวณเกรดตามเกณฑ์แบบ rule-based พร้อมศึกษารูปแบบเกรดย้อนหลังและความต่อเนื่องของการส่งมอบเพื่อสร้างคุณลักษณะ"],
  ["A classifier is proposed to identify Grade F cases using contract amount, farmer assets, high-competition-zone status, average rainfall, and the previous three years of delivery history.", "มีการเสนอ classifier เพื่อระบุกรณีเกรด F โดยใช้ปริมาณตามสัญญา ทรัพย์สินของเกษตรกร สถานะพื้นที่การแข่งขันสูง ปริมาณฝนเฉลี่ย และประวัติการส่งมอบย้อนหลังสามปี"],
  ["A separate grading approach uses contract, assets, and the previous three years of delivery history. The deck describes grade-specific training data and comparison against a rule-based grade reference.", "แนวทางจัดเกรดอีกแบบใช้ข้อมูลสัญญา ทรัพย์สิน และประวัติการส่งมอบย้อนหลังสามปี เอกสารอธิบายชุดข้อมูลฝึกแยกตามเกรดและการเปรียบเทียบกับเกรดอ้างอิงที่กำหนดด้วยกฎ"],
  ["For the Grade F classifier, the deck describes an 80/20 train-test split using Kalasin data, with Phu Wiang data used for validation. Grader evaluation is presented separately, including comparison against actual grades and the previous-year method.", "สำหรับ classifier เกรด F เอกสารระบุการแบ่งข้อมูลฝึกและทดสอบในสัดส่วน 80/20 โดยใช้ข้อมูลกาฬสินธุ์ และใช้ข้อมูลภูเวียงสำหรับ validation ส่วนการประเมินระบบจัดเกรดนำเสนอแยกต่างหาก รวมถึงการเปรียบเทียบกับเกรดจริงและวิธีของปีก่อน"],
  ["The presentation includes evaluation charts and confusion matrices, but does not provide readable numeric scores in its extracted text. No specific accuracy figure is claimed here.", "งานนำเสนอมีกราฟประเมินผลและ confusion matrix แต่ข้อความที่ดึงออกมาไม่มีคะแนนตัวเลขที่อ่านได้ จึงไม่มีการกล่าวอ้างค่าความแม่นยำเฉพาะเจาะจงในที่นี้"],
  ["The proposal includes Explainable AI with SHAP to describe which features influenced an individual prediction. This can help reviewers understand model outputs alongside a farmer’s records rather than treating a score as an unexplained decision.", "ข้อเสนอรวม Explainable AI ด้วย SHAP เพื่ออธิบายว่าคุณลักษณะใดส่งผลต่อการคาดการณ์รายบุคคล ซึ่งช่วยให้ผู้ตรวจสอบเข้าใจผลลัพธ์ของโมเดลร่วมกับข้อมูลเกษตรกร แทนการมองคะแนนเป็นการตัดสินใจที่ไม่มีคำอธิบาย"],
  ["The deck identifies additional data and evaluation of newer time-series models, including TimesFM and Time-MoE, as future work. These are exploratory directions and are not presented as completed model deployments.", "เอกสารระบุว่าการรวบรวมข้อมูลเพิ่มเติมและการประเมินโมเดล time-series รุ่นใหม่ เช่น TimesFM และ Time-MoE เป็นงานในอนาคต โดยเป็นแนวทางเพื่อการสำรวจ ไม่ใช่โมเดลที่พัฒนาใช้งานเสร็จแล้ว"],
  ["Credit grades are decision-support signals, not a complete lending decision. A real deployment would require validation across regions and time, monitoring for data quality and bias, human review, and clear processes for correcting source records and contesting outcomes.", "เกรดเครดิตเป็นสัญญาณเพื่อช่วยประกอบการตัดสินใจ ไม่ใช่คำตัดสินการปล่อยสินเชื่อทั้งหมด การใช้งานจริงต้องตรวจสอบความถูกต้องในหลายพื้นที่และช่วงเวลา ติดตามคุณภาพข้อมูลและอคติ มีมนุษย์ตรวจทาน และกำหนดขั้นตอนที่ชัดเจนสำหรับการแก้ไขข้อมูลต้นทางและโต้แย้งผลลัพธ์"],
  ["ทีมกำลังร่วมกันทำงานกับโปรเจกต์บนแล็ปท็อป", "A team collaborating on a project around a laptop"],
  ["ดูรายละเอียด MITR PHOL AI Hackathon YES Talent Camp", "View details for the MITR PHOL AI Hackathon YES Talent Camp project"],
  ["ดูรายละเอียด NocNoc Hackathon", "View details for the NocNoc Hackathon project"],
  ["ดูรายละเอียด Social Case Competition", "View details for the Social Case Competition project"],
  ["ดูรายละเอียด ASEAN Data Science Explorer", "View details for the ASEAN Data Science Explorer project"],
  ["ดูรายละเอียด OIC Insurtech Award 2024", "View details for the OIC Insurtech Award 2024 project"],
  ["ดูรายละเอียด Future Education ใน Young Safe Internet Leader Cyber Camp 4", "View details for the Future Education project in Young Safe Internet Leader Cyber Camp 4"],
  ["ดูรายละเอียด Mindset Maker Hackathon", "View details for the Mindset Maker Hackathon project"],
  ["ดูรายละเอียด Learn Lab Power 2025 และ HarmonyAI", "View details for the Learn Lab Power 2025 and HarmonyAI project"],
  ["ดูรายละเอียด Fact-athon 2025", "View details for the Fact-athon 2025 project"],
  ["ดูรายละเอียด FutureEd Fest 2026", "View details for the FutureEd Fest 2026 project"],
  ["ดูรายละเอียด depa Digital Startup Fund 2568 และ Learnscape", "View details for the depa Digital Startup Fund 2568 and Learnscape project"],
  ["ดูรายละเอียด L'OREAL Brandstorm 2025", "View details for the L'OREAL Brandstorm 2025 project"],
  ["ดูรายละเอียด PayPal AI Hackathon", "View details for the PayPal AI Hackathon project"],
  ["ดูรายละเอียด Women Thailand Cyber Top Talent 2024", "View details for the Women Thailand Cyber Top Talent 2024 project"],
  ["ดูรายละเอียด NCSA AI CTF", "View details for the NCSA AI CTF project"],
  ["ดูสรุปการอบรม Basic Penetration Testing", "View the Basic Penetration Testing training summary"],
  ["หน้าแรกของ UI รู้ทัน", "Rue Tan interface home screen"],
  ["หน้าความรู้รู้ทันกลโกง", "Rue Tan scam-awareness information screen"],
  ["หน้าแนะนำการรับมือเมื่อโดนหลอก", "Guidance screen for responding to a scam"],
  ["หน้าข่าวเตือนภัย", "Scam alert news screen"],
  ["หน้าแจ้งเรื่อง", "Report submission screen"],
  ["หน้าเปิดแอป Hypen", "Hypen app launch screen"],
  ["หน้าส่วน Commerce ของ Hypen แบบที่ 1", "Hypen commerce screen 1"],
  ["หน้าส่วน Commerce ของ Hypen แบบที่ 2", "Hypen commerce screen 2"],
  ["หน้าชุมชน Hypen", "Hypen community screen"],
  ["หน้าแผนที่ชุมชน Hypen", "Hypen community map screen"],
  ["หน้านโยบายชุมชน Hypen", "Hypen community policies screen"],
  ["หน้า Ranking ของ Hypen แบบที่ 1", "Hypen ranking screen 1"],
  ["หน้า Ranking ของ Hypen แบบที่ 2", "Hypen ranking screen 2"],
  ["หน้า Notifications ของ Hypen", "Hypen notifications screen"],
  ["หน้าเปิดแอป Food for Life", "Food for Life app launch screen"],
  ["หน้าสมัครสมาชิก Food for Life", "Food for Life registration screen"],
  ["หน้าเข้าสู่ระบบ Food for Life", "Food for Life login screen"],
  ["หน้าแรก Food for Life", "Food for Life home screen"],
  ["หน้ากิจกรรม Food for Life", "Food for Life activities screen"],
  ["หน้ารายละเอียด Food for Life แบบที่ 1", "Food for Life details screen 1"],
  ["หน้ารายละเอียด Food for Life แบบที่ 2", "Food for Life details screen 2"],
  ["หน้าสั่งอาหาร Food for Life แบบที่ 1", "Food for Life ordering screen 1"],
  ["หน้าสั่งอาหาร Food for Life แบบที่ 2", "Food for Life ordering screen 2"],
  ["หน้าสแกนใน Food for Life", "Food for Life scanning screen"],
  ["หน้าบัญชีผู้ใช้ Food for Life", "Food for Life account screen"],
  ["พื้นหลัง UI Studying Zone", "Studying Zone interface background"],
  ["หน้าแรก Studying Zone", "Studying Zone home screen"],
  ["หน้าพื้นที่อ่านหนังสือ Studying Zone", "Studying Zone study-space screen"],
  ["หน้าวางแผนการอ่านหนังสือ", "Study planning screen"],
  ["หน้าจับเวลาการอ่านหนังสือ", "Study timer screen"],
  ["หน้าเลือกเพลงสำหรับการอ่านหนังสือ", "Study music selection screen"],
  ["Future Education บนหน้าจอ Desktop", "Future Education on a desktop screen"],
  ["Future Education บนหน้าจอ iPad mini 8.3 นิ้ว", "Future Education on an 8.3-inch iPad mini screen"],
  ["Future Education บนหน้าจอ iPhone 13 mini", "Future Education on an iPhone 13 mini screen"],
  ["ภาพจำลองแบบศาลาพักผ่อนและพื้นที่สวน มุมที่ 1", "Pavilion and garden design concept, view 1"],
  ["ภาพจำลองผังพื้นที่ศาลาและลานสวน มุมที่ 2", "Pavilion and garden layout concept, view 2"],
  ["ภาพจำลองศาลาและพื้นที่สวน มุมที่ 3", "Pavilion and garden design concept, view 3"],
  ["ภาพจำลองมุมนั่งเล่นและการจัดสวน มุมที่ 4", "Lounge and garden design concept, view 4"],
  ["ภาพศาลาพักผ่อนที่สร้างจริง มุมที่ 1", "Completed pavilion, view 1"],
  ["ภาพพื้นที่ศาลาและสวนที่สร้างจริง มุมที่ 2", "Completed pavilion and garden, view 2"],
  ["ภาพศาลาและพื้นที่นั่งเล่นที่สร้างจริง มุมที่ 3", "Completed pavilion and seating area, view 3"],
  ["ภาพทางเดินและพื้นที่สวนที่สร้างจริง มุมที่ 4", "Completed walkway and garden, view 4"],
  ["ภาพจำลองแบบลานนั่งเล่นหน้าบ้าน มุมที่ 1", "Front-yard lounge design concept, view 1"],
  ["ภาพจำลองลานนั่งเล่นและไม้ประดับ มุมที่ 2", "Front-yard lounge and ornamental plants concept, view 2"],
  ["ภาพจำลองพื้นที่ลานหน้าบ้าน มุมที่ 3", "Front-yard design concept, view 3"],
  ["ภาพจำลองพื้นที่ลานหน้าบ้าน มุมที่ 4", "Front-yard design concept, view 4"],
  ["ภาพมุมนั่งเล่นหน้าบ้านที่สร้างจริง มุมที่ 1", "Completed front-yard lounge, view 1"],
  ["ภาพลานหน้าบ้านที่สร้างจริง มุมที่ 2", "Completed front yard, view 2"],
  ["ภาพจำลองเคาน์เตอร์ครัวกลางแจ้ง มุมที่ 1", "Outdoor kitchen counter design concept, view 1"],
  ["ภาพจำลองอ่างล้างจานและพื้นที่เคาน์เตอร์ มุมที่ 2", "Outdoor sink and counter design concept, view 2"],
  ["ภาพจำลองชั้นวางและพื้นที่ใช้งานครัว มุมที่ 3", "Kitchen shelving and workspace design concept, view 3"],
  ["ภาพจำลองเคาน์เตอร์และตำแหน่งเตาปรุงอาหาร มุมที่ 4", "Kitchen counter and stove layout concept, view 4"],
  ["ภาพจำลองแบบบ้านและพื้นที่ภายนอก มุมที่ 1", "House and outdoor-area design concept, view 1"],
  ["ภาพจำลองผังบ้านและพื้นที่โดยรอบ มุมที่ 2", "House and surrounding-area layout concept, view 2"],
  ["ภาพจำลององค์ประกอบบ้าน มุมที่ 3", "House design concept, view 3"],
  ["ภาพจำลองพื้นที่บ้านและสวน มุมที่ 4", "House and garden design concept, view 4"],
  ["เกียรติบัตรการเข้าร่วมกิจกรรม Fact-athon 2025", "Certificate of participation in Fact-athon 2025"],
  ["เกียรติบัตรการเข้าร่วมกิจกรรม OIC Insurtech Award 2024", "Certificate of participation in the OIC Insurtech Award 2024"],
  ["เกียรติบัตรการเข้าร่วมกิจกรรม ASEAN Data Science Explorer", "Certificate of participation in the ASEAN Data Science Explorer"],
  ["เกียรติบัตรการเข้าร่วมกิจกรรม L'OREAL Brandstorm 2025", "Certificate of participation in L'OREAL Brandstorm 2025"],
  ["เกียรติบัตรการเข้าร่วมกิจกรรม MITR PHOL AI Hackathon - YES Talent Camp", "Certificate of participation in the MITR PHOL AI Hackathon - YES Talent Camp"],
  ["เกียรติบัตรการเข้าร่วมกิจกรรม NocNoc Hackathon", "Certificate of participation in the NocNoc Hackathon"],
  ["วิทยาการคอมพิวเตอร์ · ประเทศไทย", "COMPUTER SCIENCE · THAILAND"],
  ["ด้านที่สนใจ", "FOCUS AREAS"],
  ["ปัญญาประดิษฐ์ · ข้อมูล · ความปลอดภัย", "Artificial Intelligence · Data · Security"],
  ["เรียนรู้ผ่านการลงมือทำ", "LEARN BY MAKING"],
  ["เลื่อนเพื่อสำรวจ", "SCROLL TO EXPLORE"],
  ["ประวัติ", "PROFILE"],
  ["โปรเจกต์สาธารณะบน GitHub", "PUBLIC GITHUB PROJECTS"],
  ["การแข่งขันและโครงการ", "Competitions & Programs"],
  ["ชุมชน", "COMMUNITIES"],
  ["โปรเจกต์และแนวคิด", "PROJECTS & IDEAS"],
  ["โปรเจกต์บน GitHub", "GitHub Projects"],
  ["ด้าน", "Areas of"],
  ["ความเชี่ยวชาญ", "expertise."],
  ["ข้อมูลและ AI", "DATA & AI"],
  ["ทักษะหลัก", "Core Skills"],
  ["การบริหารโครงการ", "PROJECT MANAGEMENT"],
  ["ประสบการณ์ทำงานเป็นทีม", "Team experience"],
  ["แนวทางการบริหารโครงการ", "PM methodologies"],
  ["ทักษะด้านเทคนิคและการทำงานร่วมกัน", "TECHNICAL & COLLABORATION"],
  ["ทักษะสนับสนุน", "Supporting Skills"],
  ["ภาษาและเครื่องมือ", "Languages & Tools"],
  ["ไทย · อังกฤษ · จีน", "Thai · English · Chinese"],
  ["เจ้าของภาษา · คล่องแคล่ว · พื้นฐาน", "Native · Fluent · Basic"],
  ["ทักษะ ประสบการณ์ และการศึกษา", "SKILLS, EXPERIENCE & EDUCATION"],
  ["ศึกษาในต่างประเทศ", "STUDY ABROAD"],
  ["ติดต่อ", "GET IN TOUCH"],
  ["มาร่วมสร้าง", "Let’s make"],
  ["สิ่งที่", "something"],
  ["มีความหมาย", "matter."],
  ["กลับไปด้านบน ↑", "BACK TO TOP ↑"],
  ["สร้างด้วยความใฝ่รู้", "MADE WITH CURIOSITY"],
  ["ติดต่อกัน", "LET’S CONNECT"],
  ["ทดลองต้นแบบ", "Try the prototype"],
  ["หัวข้อนวัตกรรม", "Innovation themes"],
  ["ประเด็นของโครงการ", "Project themes"],
  ["กลับไปยังผลงานทั้งหมด ↑", "Back to all projects ↑"],
  ["การแลกเปลี่ยน:", "Exchange:"],
  ["ตลาดชุมชน:", "Local marketplace:"],
  ["คะแนน:", "Points:"],
  ["อัตลักษณ์ท้องถิ่น:", "Local identity:"],
  ["รวบรวมและวิเคราะห์ข้อมูล", "Collect data and analyze"],
  ["สร้างกลยุทธ์", "Create strategies"],
  ["สร้างต้นแบบและทดลองใช้", "Create a demo and pilot"],
  ["เปิดตัวและขยายผล", "Launch and expand"],
  ["ผลกระทบที่คาดหวัง", "Intended impact"],
  ["ประเด็นที่เกี่ยวข้อง", "Focus areas"],
  ["การเรียนรู้เฉพาะบุคคล:", "Personalized learning:"],
  ["ความก้าวหน้าแบบผจญภัย:", "Adventure-based progress:"],
  ["ภารกิจประจำวัน:", "Daily challenges:"],
  ["ภารกิจบอสในข้อสอบจำลอง:", "Mock Test Boss Battles:"],
  ["ภารกิจบอสในดันเจี้ยนแบบหลายผู้เล่น:", "Multiplayer Dungeon Boss Battles:"],
  ["เนื้อหาที่ได้รับการสนับสนุน:", "Sponsored content:"],
  ["การซื้อในแอปและรางวัล:", "In-app purchases and rewards:"],
  ["วงจรการพัฒนานวัตกรรม", "Innovation Development Life Cycle"],
  ["พื้นที่ทดลองอาชีพ:", "Career Sandbox:"],
  ["บูธถ่ายภาพอาชีพด้วย AI:", "AI Career Photo Booth:"],
  ["รหัส QR:", "QR Code:"],
  ["เนื้อหาวิดีโอ:", "Video Content:"],
  ["พื้นที่เชิงพาณิชย์:", "Commercial Spaces:"],
  ["ทรงผมและหนวดเครา:", "Hairstyle & Beard:"],
  ["น้ำหอมและการดูแลผิวกาย:", "Fragrance & Body Care:"],
  ["โค้ชและถาม-ตอบ:", "Coach & Q&A:"],
  ["ทดลองเสมือนจริง:", "Virtual Try-On:"],
  ["เกมการ์ด:", "Card Game:"],
  ["ใบงาน:", "Worksheet:"],
  ["บัตรคำ:", "Flash Card:"],
  ["การเรียนรู้ของเครื่อง", "Machine Learning"],
  ["การวิเคราะห์ทางสถิติ", "Statistical Analysis"],
  ["การประเมินและปรับปรุงโมเดล", "Model Evaluation & Optimization"],
  ["การเขียนพรอมป์ต์ AI", "AI Prompting"],
  ["OOP · พื้นฐานการออกแบบระบบ", "OOP · System Design Fundamentals"],
  ["การทดสอบเจาะระบบ", "Penetration Testing"],
  ["การสื่อสาร · การเล่าเรื่องด้วยข้อมูล", "Communication · Data Storytelling"],
  ["ความตระหนักด้านความเป็นส่วนตัวของข้อมูล", "Data Privacy Awareness"],
  ["ตรวจสอบภาพข่าวเหตุการณ์ก่อสร้าง", "Verifying an image of a construction incident"],
  ["Fact-athon คืออะไร", "What is Fact-athon?"],
  ["โจทย์ที่ 3: ภาพก่อสร้างกับถนนพระราม 2", "Challenge 3: A construction image and Rama II Road"],
  ["กรณีศึกษาตั้งต้นจากภาพและข้อความที่ถูกแชร์หลังเหตุสะพานก่อสร้างบนถนนพระราม 2 ถล่ม พร้อมการคาดการณ์หรือเตือนว่าอาจเกิดเหตุซ้ำ การตรวจสอบในเอกสารพบว่า ภาพที่นำมาแชร์ไม่ได้ถ่ายบริเวณถนนพระราม 2 แต่เป็นภาพงานก่อสร้างสะพานข้ามแยก ณ ระนอง บริเวณทางพิเศษเฉลิมมหานคร แถวคลองเตย", "The case study began with an image and message shared after a construction bridge collapsed on Rama II Road, accompanied by predictions or warnings of another incident. The documented verification found that the image was not taken on Rama II Road; it showed construction at the Na Ranong intersection on the Chalerm Maha Nakhon Expressway near Khlong Toei."],
  ["ข้อสรุปสำคัญของกรณีนี้คือภาพถูกนำเสนอผิดสถานที่และบริบท จึงควรแยกสิ่งที่หลักฐานยืนยันได้ออกจากการคาดเดาเจตนาของผู้เผยแพร่", "The key finding is that the image was presented with the wrong location and context. Evidence-based findings should be separated from speculation about the publisher's intent."],
  ["อ่านโพสต์และตรวจรายละเอียดของข้อกล่าวอ้างก่อนเริ่มค้นหา", "Read the post and examine the claim before searching."],
  ["ค้นข่าวและข้อมูลเกี่ยวกับเหตุการณ์ที่กล่าวถึงจากหลายแหล่ง", "Search multiple sources for news and information about the reported event."],
  ["ใช้ Reverse Image Search และ Google Lens เพื่อหาแหล่งที่มาหรือการใช้ภาพก่อนหน้า", "Use reverse image search and Google Lens to find the image's source or earlier uses."],
  ["รวบรวมเบาะแสจากโพสต์และความคิดเห็น โดยตรวจสอบที่มาอีกครั้ง", "Collect clues from posts and comments, then verify their sources."],
  ["เทียบสถานที่กับ Google Maps และ Street View", "Compare locations using Google Maps and Street View."],
  ["ค้นข้อมูลโครงการก่อสร้างและช่วงเวลาจากเอกสารหรือแหล่งที่เกี่ยวข้อง", "Check relevant documents and sources for construction-project details and dates."],
  ["สรุปว่าหลักฐานยืนยันอะไรได้ และระบุข้อจำกัดของข้อมูล", "Summarize what the evidence can establish and note its limitations."],
  ["ค้นข่าว รายละเอียดโครงการ และแหล่งข้อมูลที่เกี่ยวข้อง", "Search for news, project details, and relevant sources."],
  ["ค้นหาภาพที่คล้ายกันหรือปรากฏในบริบทอื่น", "Find similar images or uses in other contexts."],
  ["เปรียบเทียบตำแหน่งและลักษณะสถานที่", "Compare the location and characteristics of the site."],
  ["ตรวจสอบภาพแวดล้อมและจุดสังเกต", "Check the surroundings and landmarks."],
  ["เอกสารจากแหล่งทางการ:", "Official-source documents:"],
  ["ตรวจสอบรายละเอียดและช่วงเวลาของโครงการ", "Verify project details and dates."],
  ["ทำความเข้าใจความแตกต่างระหว่างข่าวปลอม ข้อมูลผิดพลาด และข้อมูลบิดเบือน", "Understand the differences between fake news, misinformation, and disinformation."],
  ["ฝึกตรวจสอบข้อความและภาพด้วยการค้นหาข้ามแหล่ง", "Practice verifying text and images across multiple sources."],
  ["ใช้เบาะแสทางภูมิศาสตร์และช่วงเวลาเพื่อทดสอบความสอดคล้องของเรื่องราว", "Use geographic and time-based clues to test whether a story is consistent."],
  ["ฝึกไม่รีบแชร์ข้อมูลที่กระตุ้นความกลัวก่อนตรวจสอบบริบท", "Avoid quickly sharing fear-inducing claims before checking their context."],
  ["นำความรู้ด้านการรู้เท่าทันสื่อไปช่วยเผยแพร่การตรวจสอบข้อมูลอย่างรับผิดชอบ", "Apply media-literacy skills to encourage responsible fact-checking."],
  ["เริ่มจากตั้งคำถามกับข้อกล่าวอ้าง แยกองค์ประกอบที่ตรวจสอบได้ แล้วหาหลักฐานที่เป็นอิสระจากกัน เมื่อพบข้อมูลขัดแย้ง ควรตรวจสอบแหล่งที่มาและเวลาเพิ่มเติม แทนการเลือกเชื่อเฉพาะข้อมูลที่สนับสนุนความคิดเดิม", "Start by questioning the claim, separating verifiable elements, and seeking independent evidence. When information conflicts, check sources and dates rather than accepting only what confirms an existing belief."],
]);
const thaiToEnglishTranslations = new Map();
const reverseSharedTranslations = new Map();
for (const [first, second] of sharedTranslations) {
  const firstIsThai = /[\u0E00-\u0E7F]/.test(first);
  const secondIsThai = /[\u0E00-\u0E7F]/.test(second);
  if (firstIsThai && !secondIsThai) {
    thaiToEnglishTranslations.set(first, second);
    reverseSharedTranslations.set(second, first);
  } else if (!firstIsThai && secondIsThai) {
    reverseSharedTranslations.set(first, second);
    thaiToEnglishTranslations.set(second, first);
  }
}
const originalTextNodes = new WeakMap();

const casePageTranslations = {
  "asean-data-science-explorer.html": {
    description: [
      "ASEAN Data Science Explorer — แนวคิดแอปพลิเคชันจัดการชุมชนที่เชื่อมโยงการมีส่วนร่วม การดูแลสิ่งแวดล้อม การค้า และการเตรียมพร้อมรับมือภัยพิบัติ",
      "ASEAN Data Science Explorer — a community-management application concept connecting local participation, environmental action, commerce, and disaster readiness.",
    ],
    lead: [
      "แนวคิดเชื่อมโยงชุมชนเพื่อการจัดการที่มีประสิทธิภาพและความยั่งยืนในระยะยาว ผ่านการมีส่วนร่วม การแบ่งปันทรัพยากร และการลงมือทำร่วมกัน",
      "Connecting communities for enhanced management and long-term sustainability through participation, shared resources, and collective action.",
    ],
    overview: [
      "ข้อเสนอนี้มองว่าการจัดการชุมชนที่ไม่มีประสิทธิภาพเป็นสาเหตุร่วมของความท้าทายด้านเมืองที่ยั่งยืนและการรับมือกับสภาพภูมิอากาศ จึงนำเสนอแนวคิดแอปพลิเคชันที่ช่วยให้ผู้อยู่อาศัยมีส่วนร่วมในการตัดสินใจ เชื่อมโยงกัน และร่วมมือข้ามชุมชน โดยเริ่มจากการเสริมความเข้มแข็งให้แต่ละชุมชน ก่อนเชื่อมโยงเพื่อสนับสนุนกันและสร้างความยั่งยืนในระยะยาว",
      "The proposal identifies ineffective community management as a shared root problem behind challenges related to sustainable cities and climate action. It presents an application concept that helps residents participate in local decisions, connect with one another, and collaborate across communities. The approach starts by strengthening individual communities, then aims to connect them for mutual support and long-term sustainability.",
    ],
  },
  "depa-digital-startup-fund-2568.html": {
    description: [
      "Learnscape — แพลตฟอร์มการเรียนรู้แบบ RPG ที่ใช้ AI เปลี่ยนการเตรียมสอบให้เป็นภารกิจรายวัน การต่อสู้กับ Boss และการแข่งขันระหว่าง Guild",
      "Learnscape — an AI-powered RPG learning platform that turns exam preparation into daily challenges, boss battles, and guild competition.",
    ],
    lead: [
      "นวัตกรรมที่เปลี่ยนการเตรียมสอบให้เป็นการผจญภัยแบบ RPG ที่น่าตื่นเต้น ผสานการเรียนรู้ด้วย AI การแข่งขันระหว่าง Guild และ Gamification พร้อมต่อยอดสู่ตลาด EdTech ในเอเชียตะวันออกเฉียงใต้",
      "Innovation transforms test preparation into an exciting RPG adventure. With AI-powered learning, competitive guilds, and gamification, it is poised to disrupt the EdTech space and expand across Southeast Asia.",
    ],
    overview: [
      "Learnscape เป็นแนวคิดแพลตฟอร์มการเรียนรู้แบบผจญภัยที่เปลี่ยนการเตรียมสอบให้เป็นเกม นักเรียนเลือกมหาวิทยาลัยและคณะที่ตั้งเป้าหมาย จากนั้นฝึกผ่านภารกิจที่ปรับให้เหมาะกับแต่ละคน การต่อสู้กับ Boss ในข้อสอบจำลอง ดันเจี้ยนแบบ Multiplayer และการแข่งขันระหว่าง Guild แนวคิดการเรียนรู้ด้วย AI และเส้นทางที่อิงความก้าวหน้ามุ่งทำให้การเรียนสนุกและตอบสนองต่อผู้เรียนแต่ละคนมากขึ้น",
      "Learnscape is an adventure-based learning platform concept that turns exam preparation into a game. Students choose a target university and major, then practice through personalized challenges, mock-test boss battles, multiplayer dungeons, and guild competition. AI-powered learning and progress-based paths are intended to make studying more engaging and responsive to each learner.",
    ],
  },
  "fact-athon-2025.html": {
    description: [
      "Fact-athon 2025 — เรียนรู้ Fact-checking และ Media Literacy ผ่านกรณีศึกษาภาพข่าวเหตุการณ์ก่อสร้างบนถนนพระราม 2",
      "Fact-athon 2025 — a fact-checking and media-literacy activity exploring a construction incident image from Rama II Road.",
    ],
    lead: [
      "กิจกรรมเรียนรู้และระดมสมองด้าน Fact-checking ฝึกแยกข้อเท็จจริงออกจากข้อมูลคลาดเคลื่อนหรือบิดเบือน ผ่านกรณีศึกษาและเครื่องมือค้นคว้าหลากหลายรูปแบบ",
      "A learning and brainstorming activity on fact-checking, practicing how to distinguish facts from inaccurate or misleading information through case studies and research tools.",
    ],
    overview: [
      "Fact-athon หรือ FACTkathon เป็นกิจกรรมอบรมและระดมสมองรูปแบบ Hackathon ที่มุ่งฝึก Fact-checking การค้นหาบริบทของข้อมูล และการรับมือกับข่าวปลอมหรือข้อมูลบิดเบือนบนโลกออนไลน์ ผู้เข้าร่วมฝึกค้นคว้าและตรวจสอบหลักฐานจากกรณีศึกษา แทนการตัดสินจากข้อความหรือภาพที่เห็นเพียงอย่างเดียว",
      "Fact-athon, also called FACTkathon, is a hackathon-style training and brainstorming activity focused on fact-checking, finding context, and addressing fake news and misinformation online. Participants practice researching and verifying evidence through case studies rather than judging information from a post or image alone.",
    ],
  },
  "futureed-fest-2026.html": {
    description: [
      "AI Time Machine — แนวคิดแพลตฟอร์ม AI ช่วยนักศึกษาสำรวจศักยภาพ ทดลองทำงาน และวางแผนอนาคตใน FutureEd Fest 2026",
      "AI Time Machine — an AI platform concept for students to explore their strengths, try simulated work, and plan their future at FutureEd Fest 2026.",
    ],
    lead: [
      "จำลองการเปลี่ยนสาขาและสำรวจอนาคต ช่วยให้นักศึกษาค้นพบศักยภาพ ทดลองสัมผัสงานจริง และวางแผนพัฒนาตัวเองต่อในชีวิตประจำวัน",
      "A major-change and future-planning simulation that helps students discover their strengths, try work experiences, and continue developing in everyday life.",
    ],
    overview: [
      "AI Time Machine ผสานประสบการณ์ออฟไลน์แบบ Pop-up กับแพลตฟอร์มออนไลน์ ให้ผู้เข้าร่วมสำรวจความสนใจและศักยภาพผ่านสถานีประสบการณ์ ทดลองทำภารกิจจำลองงาน และมองเห็นภาพอนาคตของตัวเอง จากนั้นเชื่อมต่อไปยัง Web App ที่มีภารกิจรายวันและ Skill Roadmap เพื่อให้เรียนรู้ต่อเนื่องหลังจบกิจกรรม",
      "AI Time Machine combines an offline pop-up experience with an online platform. Participants explore their interests and strengths at interactive stations, try simulated work tasks, and picture a possible future. They can then continue through a web app with daily challenges and a Skill Roadmap.",
    ],
  },
  "harmony-ai-learn-lab-power-2025.html": {
    description: [
      "HarmonyAI — แนวคิด AI Music Director สำหรับสร้าง Playlist ตามบริบทและเชื่อมเพลงอย่างลื่นไหลใน Learn Lab Power 2025",
      "HarmonyAI — an AI Music Director concept for context-aware playlists and smooth track transitions, presented at Learn Lab Power 2025.",
    ],
    lead: [
      "แนวคิด AI Music Director ที่ช่วยคัดเลือก จัดลำดับ และเชื่อมเพลงให้เหมาะกับวิดีโอ อีเวนต์ และพื้นที่เชิงพาณิชย์",
      "An AI Music Director concept that selects, orders, and transitions tracks for videos, events, and commercial spaces.",
    ],
    overview: [
      "HarmonyAI เสนอเครื่องมือช่วยสร้าง Soundtrack ที่เหมาะกับบริบท โดยไม่ต้องค้นหาและทดลองฟังทีละเพลง ผู้ใช้ระบุ Genre, Mood, Tempo และกิจกรรม เช่น เพลง EDM พลังงานสูงสำหรับออกกำลังกาย จากนั้น AI จะให้คะแนนความเข้ากัน จัดเรียงเพลง และเลือกจุดเปลี่ยนเพื่อให้ Playlist ฟังต่อเนื่องยิ่งขึ้น",
      "HarmonyAI proposes a tool for creating context-aware soundtracks without searching and previewing tracks one by one. Users specify a genre, mood, tempo, and activity—for example, high-energy EDM for a workout. AI then scores track fit, orders the tracks, and selects transition points for a smoother playlist.",
    ],
  },
  "loreal-brandstorm-2025.html": {
    description: [
      "L’Reborn — แนวคิด AI Grooming และ Lifestyle Assistant สำหรับผู้ชายจาก L'OREAL Brandstorm 2025",
      "L’Reborn — an AI grooming and lifestyle assistant concept for men, developed for L'OREAL Brandstorm 2025.",
    ],
    lead: [
      "ผู้ช่วยดูแลตัวเองและไลฟ์สไตล์สำหรับผู้ชายที่ใช้ AI แนะนำการดูแลผิว ทรงผม หนวดเครา กลิ่นหอม และการแต่งตัวให้เหมาะกับแต่ละคน",
      "An AI-powered personal-care and lifestyle assistant for men, offering tailored guidance on skincare, hairstyles, beards, fragrance, and clothing.",
    ],
    overview: [
      "L’Reborn เป็นแนวคิด AI Grooming & Lifestyle Assistant ที่ช่วยให้การดูแลตัวเองเข้าใจง่ายและทำต่อเนื่องได้ ผู้ใช้รับคำแนะนำตามรูปหน้า สภาพผิว รูปร่าง ไลฟ์สไตล์ ตารางประจำวัน และสภาพแวดล้อม พร้อมทดลองลุคผ่าน AR และเรียนรู้การเลือกผลิตภัณฑ์ที่เหมาะกับตัวเอง",
      "L’Reborn is an AI Grooming & Lifestyle Assistant concept designed to make personal care easier to understand and maintain. It tailors guidance to a user's face shape, skin, body type, lifestyle, daily schedule, and environment, with AR look previews and help choosing suitable products.",
    ],
  },
  "mindset-maker-hackathon.html": {
    description: [
      "SAY — ชุดกิจกรรมเพื่อสำรวจเป้าหมาย ตัวตน และการพูดกับตัวเองเชิงบวก จาก Mindset Maker Hackathon 2023",
      "SAY — an activity toolkit for exploring goals, identity, and positive self-talk, created for Mindset Maker Hackathon 2023.",
    ],
    lead: [
      "ชุดกิจกรรมชวนผู้เข้าร่วมสำรวจเป้าหมาย รู้จักจุดแข็งและคุณค่าของตัวเอง พร้อมฝึกสร้างอารมณ์เชิงบวกผ่านเครื่องมือแบบมีส่วนร่วม",
      "An activity toolkit that helps participants explore their goals, recognize their strengths and values, and practice positive emotions through interactive tools.",
    ],
    overview: [
      "SAY ออกแบบชุดกิจกรรมสำหรับนักศึกษา โดยเริ่มจากโจทย์เรื่องการไม่มีเป้าหมายชัดเจน การไม่เห็นคุณค่าของตัวเอง และการติดอยู่กับปัญหาหรืออารมณ์ แนวคิดแบ่งเป็น “SAY your goals”, “SAY your true self” และ “SAY your emotions” เพื่อชวนผู้เข้าร่วมสะท้อนสิ่งที่ต้องการ จุดแข็ง และวิธีพูดกับตัวเอง",
      "SAY is an activity toolkit for students, shaped around challenges such as unclear goals, low self-worth, and getting stuck in difficult emotions. Its three parts—“SAY your goals,” “SAY your true self,” and “SAY your emotions”—guide participants in reflecting on what they want, their strengths, and how they talk to themselves.",
    ],
  },
  "mitr-phol-ai-hackathon.html": {
    description: [
      "AI Credit Scoring — แนวทาง Machine Learning สำหรับประเมินระดับเครดิตเกษตรกรผู้ปลูกอ้อยใน MITR PHOL AI Hackathon YES Talent Camp",
      "AI Credit Scoring — a machine-learning approach to assessing sugarcane farmer credit grades for the MITR PHOL AI Hackathon YES Talent Camp.",
    ],
    lead: [
      "แนวทางที่ใช้ข้อมูลเพื่อประเมินระดับเครดิตเกษตรกรผู้ปลูกอ้อย และสนับสนุนการตัดสินใจจัดสรรเงินทุนให้รวดเร็วและสม่ำเสมอยิ่งขึ้น",
      "A data-driven approach to assess sugarcane farmer credit grades and support faster, more consistent funding decisions.",
    ],
    overview: [
      "ข้อเสนอนี้ศึกษาการใช้ข้อมูลเกษตรกรย้อนหลังและข้อมูลการเกษตรเพื่อช่วยประเมินระดับเครดิตและการจัดสรรเงินทุน โดยใช้แนวทางสร้างโมเดลสองส่วน ได้แก่ ระบุกรณี Grade F และประเมินระดับของเกษตรกรรายอื่นจากข้อมูลย้อนหลังกับปัจจัยบริบททางการเกษตร เป้าหมายคือช่วยจัดสรรเงินทุนให้เหมาะสม พร้อมทำให้การประเมินสม่ำเสมอและรวดเร็วยิ่งขึ้น",
      "The proposal explores how historical farmer and agricultural data can support credit-grade assessment and funding decisions. It uses a two-part modeling approach: identify Grade F cases and estimate grades for other farmers using historical records and contextual agricultural features. The stated objective is to help direct funding to suitable applicants while making assessment more consistent and timely.",
    ],
  },
  "nocnoc-hackathon.html": {
    description: [
      "NocNoc Hackathon — แนวคิดระบบแนะนำสินค้าเฟอร์นิเจอร์เฉพาะบุคคลด้วย Crepe Cake Model และ NocNoc Room",
      "NocNoc Hackathon — a personalized furniture recommendation concept using the Crepe Cake Model and NocNoc Room.",
    ],
    lead: [
      "แนวคิดระบบแนะนำสินค้าแบบเฉพาะบุคคลที่ผสานพฤติกรรมผู้ใช้กับข้อมูลสินค้า พร้อมนำเสนอไอเดียผ่าน Feed และห้องตัวอย่างเฟอร์นิเจอร์ 3D ใน NocNoc Room",
      "A personalized product-recommendation concept combining user behavior and product data, presented through a feed and 3D furniture showroom in NocNoc Room.",
    ],
    overview: [
      "Crepe Cake Model คือแนวคิดระบบแนะนำสินค้าแบบ Personalized ที่รวมโมเดลหลายแบบเข้าด้วยกัน เพื่อเสนอสินค้าให้ตรงกับความสนใจและความต้องการของผู้ใช้มากขึ้น ผลลัพธ์นำเสนอเป็น Feed แนะนำสินค้า และเชื่อมกับ NocNoc Room ซึ่งเป็นแนวคิดห้องตัวอย่างพร้อมเฟอร์นิเจอร์ 3D ให้เห็นสินค้าในบริบทของการตกแต่งบ้าน",
      "The Crepe Cake Model is a personalized recommendation concept that combines multiple models to better match products to user interests and needs. Recommendations appear in a product feed and connect to NocNoc Room, a virtual showroom concept where 3D furniture can be viewed in a home-design context.",
    ],
  },
  "nsca-ai-ctf.html": {
    description: [
      "NCSA AI CTF — ประสบการณ์ใช้ Generative AI และ Prompt Engineering ช่วยวิเคราะห์โจทย์และค้นหา flag ในการแข่งขัน CTF",
      "NCSA AI CTF — using Generative AI and Prompt Engineering to analyze challenges and find flags in a CTF competition.",
    ],
    lead: [
      "ทดลองใช้ Generative AI และ Prompt Engineering เป็นผู้ช่วยในการอ่านโจทย์ วิเคราะห์เบาะแส และค้นหา flag ในกิจกรรม CTF",
      "An exploration of Generative AI and Prompt Engineering as aids for reading challenges, analyzing clues, and finding flags in a CTF activity.",
    ],
    overview: [
      "CTF เป็นกิจกรรมที่ให้ผู้เข้าร่วมแก้โจทย์ในสภาพแวดล้อมที่กำหนด เพื่อค้นหา flag ซึ่งยืนยันว่าแก้โจทย์สำเร็จ ในกิจกรรมนี้ได้ทดลองใช้ Generative AI เป็นเครื่องมือช่วยคิด โดยให้บริบทของโจทย์อย่างชัดเจน ตั้งคำถามเจาะจง และนำคำตอบไปใช้เป็นแนวทางตรวจสอบเบาะแสด้วยตนเอง",
      "A CTF is an activity in which participants solve challenges in a defined environment to find a flag that confirms completion. This activity explored Generative AI as a thinking aid: provide clear challenge context, ask focused questions, and use responses as suggestions to verify clues independently.",
    ],
  },
  "oic-insurtech-award-2024.html": {
    description: [
      "Secured Who — แนวคิดเกมจำลองสถานการณ์เพื่อเรียนรู้การจัดการความเสี่ยงและประกันภัยใน OIC Insurtech Award 2024",
      "Secured Who — a simulation-game concept for learning risk management and insurance, developed for OIC Insurtech Award 2024.",
    ],
    lead: [
      "เกมจำลองสถานการณ์ที่ช่วยให้คนรุ่นใหม่เรียนรู้การจัดการความเสี่ยงและเข้าใจการเลือกประกันผ่านเรื่องราวและการตัดสินใจในเกม",
      "A scenario-based game that helps young people learn risk management and understand insurance choices through stories and in-game decisions.",
    ],
    overview: [
      "Secured Who นำเสนอแนวคิดเกมจำลองสถานการณ์แบบมีเรื่องราว ให้ผู้เล่นพบเหตุการณ์ในชีวิต เช่น การเดินทาง การเจ็บป่วย อุบัติเหตุ หรือความเสียหายต่อทรัพย์สิน แล้วตัดสินใจจัดการความเสี่ยงภายใต้เงื่อนไขและงบประมาณที่กำหนด แนวคิดใช้ AI, Machine Learning และ Data Science เพื่อปรับสถานการณ์ วิเคราะห์การตัดสินใจ และนำเสนอความรู้เรื่องประกันภัยให้น่าสนใจและเข้าใจง่ายขึ้น",
      "Secured Who is a story-based simulation game concept in which players encounter life events such as travel, illness, accidents, or property damage, then make risk-management decisions within set conditions and budgets. The concept applies AI, Machine Learning, and Data Science to adapt scenarios, analyze decisions, and make insurance knowledge more engaging and accessible.",
    ],
  },
  "oscp-basic-penetration-testing.html": {
    description: [
      "สรุปการอบรม Basic Penetration Testing 5 วันใน OSCP Bootcamp โดย NCSA และ THNCA",
      "A summary of five days of Basic Penetration Testing training in the OSCP Bootcamp by NCSA and THNCA.",
    ],
    lead: [
      "สรุปเนื้อหาการอบรม Basic Penetration Testing ระยะเวลา 5 วัน ครอบคลุมจริยธรรมและขอบเขตการทดสอบ การสำรวจและประเมินความเสี่ยง ความปลอดภัยเว็บและเครือข่าย ตลอดจนการสื่อสารผลการประเมิน",
      "A five-day Basic Penetration Testing training summary covering testing ethics and scope, reconnaissance and risk assessment, web and network security, and communicating assessment results.",
    ],
    overview: [
      "หลักสูตรปูพื้นฐานกระบวนการทดสอบเจาะระบบและการประเมินช่องโหว่ ตั้งแต่การกำหนดขอบเขตและทำงานอย่างมีจริยธรรม การสำรวจข้อมูลและประเมินความเสี่ยง ไปจนถึงการสรุปผลและสื่อสารกับผู้เกี่ยวข้อง เนื้อหาบางส่วนเป็นการฝึกในห้องปฏิบัติการที่จัดเตรียมเป้าหมายจำลองไว้โดยเฉพาะ",
      "The course introduces penetration-testing and vulnerability-assessment processes, from defining scope and working ethically to reconnaissance, risk assessment, reporting, and stakeholder communication. Some topics are practiced in a lab with purpose-built simulated targets.",
    ],
  },
  "paypal-ai-hackathon.html": {
    description: [
      "VentureQuest AI — เครื่องมือสร้าง Startup ด้วย AI ตลาดจำลอง 3D และประสบการณ์ PayPal Sandbox ที่เลือกใช้งานได้",
      "VentureQuest AI — an AI-assisted startup builder, simulated 3D market, and optional PayPal Sandbox experience.",
    ],
    lead: [
      "เปลี่ยนไอเดีย Startup ให้เป็นธุรกิจที่พัฒนาด้วย AI ทดลองในตลาด 3D และสำรวจการสนับสนุนจากชุมชนผ่าน PayPal Sandbox",
      "Turn startup ideas into AI-shaped ventures, test them in a 3D market, and explore community support with PayPal Sandbox.",
    ],
    overview: [
      "VentureQuest AI ช่วยพัฒนาไอเดีย Startup ตั้งแต่การประเมินความเป็นไปได้ด้วย AI ตลาดจำลอง ไปจนถึงการทดลองขนาดเล็กครั้งแรก ย่านนวัตกรรม 3D เพิ่มวิธีสนุก ๆ ในการพบผู้ก่อตั้งและสำรวจสถานการณ์ตลาดสมมติ ส่วน PayPal Sandbox ที่เลือกใช้ได้จะเชื่อม Checkout ทดสอบที่ผู้ใช้อนุมัติเข้ากับสัญญาณตลาดจำลองที่มองเห็นได้",
      "VentureQuest AI helps people take an early startup idea through an AI-assisted feasibility review, a simulated market, and a first small experiment. Its 3D innovation district adds a playful way to meet founders and explore fictional market scenarios. Optional PayPal Sandbox support connects a user-approved test Checkout to a visible demo market signal.",
    ],
  },
  "social-case-competition.html": {
    description: [
      "Best Alternative — แนวคิดใช้ Big Data พัฒนาธุรกิจค้าปลีกไทยจาก Social Case Competition, G-Able Track",
      "Best Alternative — a Big Data proposal for improving Thai retail, developed for the G-Able Track of Social Case Competition.",
    ],
    lead: [
      "Best Alternative: ใช้ข้อมูลและเทคโนโลยีช่วยให้ธุรกิจค้าปลีกไทยเข้าใจลูกค้า จัดการการดำเนินงาน และเติบโตอย่างยั่งยืน",
      "Best Alternative uses data and technology to help Thai retailers understand customers, manage operations, and grow sustainably.",
    ],
    overview: [
      "ข้อเสนอนี้ใช้ Big Data เพื่อช่วยธุรกิจค้าปลีกเก็บและวิเคราะห์ข้อมูลอย่างเป็นระบบ ทำความเข้าใจวงจรชีวิตและพฤติกรรมลูกค้า ปรับปรุงสินค้าและบริการ เพิ่มประสิทธิภาพการจัดการสินค้า และเตรียมรับมือความเสี่ยง แนวคิดยังครอบคลุมการใช้ข้อมูลร่วมกับ Cybersecurity, Cloud and Data Center, Data and Analytics, Digital Business และ Managed Tech Services",
      "The proposal positions Big Data as a way for retailers to collect and analyze data systematically, understand customer lifecycles and behavior, improve products and services, manage inventory more effectively, and prepare for risk. It also connects data use with Cybersecurity, Cloud and Data Center, Data and Analytics, Digital Business, and Managed Tech Services.",
    ],
  },
  "women-thailand-cyber-top-talent-2024.html": {
    description: [
      "ประสบการณ์เข้าร่วม Women Thailand Cyber Top Talent 2024 การแข่งขัน CTF ด้าน Cybersecurity",
      "Experience representing a university at Women Thailand Cyber Top Talent 2024, a Cybersecurity CTF competition.",
    ],
    lead: [
      "ประสบการณ์เป็นตัวแทนมหาวิทยาลัยเข้าร่วมการแข่งขัน Capture The Flag (CTF) ที่ท้าทายให้ประยุกต์ความรู้ Cybersecurity วิเคราะห์โจทย์และค้นหา flag ภายในเวลาที่กำหนด",
      "Represented my university in a Capture The Flag (CTF) competition, applying Cybersecurity knowledge to analyze challenges and find flags within a time limit.",
    ],
    overview: [
      "Capture The Flag หรือ CTF เป็นการแข่งขันด้าน Cybersecurity ที่ให้ผู้เข้าแข่งขันทำโจทย์ในสภาพแวดล้อมที่จัดเตรียมไว้ เพื่อฝึกวิเคราะห์ปัญหาและค้นหาคำตอบหรือ flag ในแต่ละโจทย์ การแข่งขันครอบคลุมหลายสาขา จึงต้องใช้ทั้งความรู้ทางเทคนิค การคิดเป็นขั้นตอน และการบริหารเวลา",
      "Capture The Flag, or CTF, is a Cybersecurity competition where participants solve challenges in a prepared environment to practice problem analysis and find an answer or flag for each challenge. It spans multiple disciplines, requiring technical knowledge, structured thinking, and time management.",
    ],
  },
};

const header = document.querySelector(".site-header");
if (header) {
  const availability = header.querySelector(".availability");
  header.insertBefore(languageToggle, availability || null);
}

function applyLanguage(language) {
  const selectedLanguage = language === "en" ? "en" : "th";
  document.documentElement.lang = selectedLanguage;
  const pageTranslation = casePageTranslations[location.pathname.split("/").pop()];
  if (pageTranslation) {
    const languageIndex = selectedLanguage === "en" ? 1 : 0;
    const description = document.querySelector('meta[name="description"]');
    const lead = document.querySelector(".case-lead");
    const overview = document.querySelector(".case-overview > p");
    if (description) description.setAttribute("content", pageTranslation.description[languageIndex]);
    if (lead) lead.textContent = pageTranslation.lead[languageIndex];
    if (overview) overview.textContent = pageTranslation.overview[languageIndex];
  }
  languageToggle.setAttribute("aria-checked", String(selectedLanguage === "en"));
  languageToggle.setAttribute(
    "aria-label",
    selectedLanguage === "en" ? "Switch to Thai" : "Switch to English",
  );
  languageToggle.dataset.language = selectedLanguage;
  document.querySelectorAll(".site-nav").forEach((nav) => {
    nav.setAttribute(
      "aria-label",
      selectedLanguage === "en"
        ? nav.classList.contains("case-nav") ? "Page navigation" : "Main navigation"
        : nav.classList.contains("case-nav") ? "เมนูหน้านี้" : "เมนูหลัก",
    );
  });
  document.querySelectorAll(".case-actions").forEach((actions) => {
    actions.setAttribute("aria-label", selectedLanguage === "en" ? "Project links" : "ลิงก์โครงการ");
  });
  document.querySelectorAll(".case-tags[aria-label]").forEach((tags) => {
    tags.setAttribute(
      "aria-label",
      selectedLanguage === "en" ? "Project technologies and topics" : "เทคโนโลยีและหัวข้อของโครงการ",
    );
  });
  document.querySelectorAll('meta[name="description"][data-th][data-en]').forEach((meta) => {
    meta.setAttribute("content", meta.dataset[selectedLanguage]);
  });
  const brand = document.querySelector(".brand");
  if (brand) {
    brand.setAttribute(
      "aria-label",
      selectedLanguage === "en" ? "Back to portfolio home" : "กลับไปหน้าแรก",
    );
  }

  document.querySelectorAll("[data-th][data-en]").forEach((element) => {
    const translatedValue = element.dataset[selectedLanguage === "en" ? "en" : "th"];
    if (element.hasAttribute("alt")) element.setAttribute("alt", translatedValue);
    if (element.hasAttribute("aria-label")) element.setAttribute("aria-label", translatedValue);
    if (element.hasAttribute("title")) element.setAttribute("title", translatedValue);
    if (element.tagName === "META") {
      element.setAttribute("content", translatedValue);
      return;
    }
    if (element.tagName === "TITLE") {
      document.title = translatedValue;
      return;
    }
    if (element.tagName === "IMG") return;
    element.innerHTML = translatedValue;
  });

  ["alt", "title", "aria-label"].forEach((attribute) => {
    const dataAttribute = attribute.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    document.querySelectorAll(`[data-th-${attribute}][data-en-${attribute}]`).forEach((element) => {
      element.setAttribute(
        attribute,
        element.dataset[`${selectedLanguage === "en" ? "en" : "th"}${dataAttribute[0].toUpperCase()}${dataAttribute.slice(1)}`],
      );
    });
  });

  document.querySelectorAll("[alt], [title], [aria-label]").forEach((element) => {
    ["alt", "title", "aria-label"].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (!value) return;
      const normalizedValue = value.trim().replace(/\s+/g, " ");
      const translation = selectedLanguage === "en"
        ? thaiToEnglishTranslations.get(normalizedValue)
        : reverseSharedTranslations.get(normalizedValue);
      if (translation) element.setAttribute(attribute, translation);
    });
  });

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    const textNode = textWalker.currentNode;
    if (textNode.parentElement.closest("[data-th][data-en]")) continue;
    if (!originalTextNodes.has(textNode)) originalTextNodes.set(textNode, textNode.nodeValue);
    const originalText = originalTextNodes.get(textNode);
    const trimmedText = originalText.trim().replace(/\s+/g, " ");
    const translation = selectedLanguage === "en"
      ? thaiToEnglishTranslations.get(trimmedText)
      : reverseSharedTranslations.get(trimmedText);
    if (translation) {
      const leadingWhitespace = originalText.match(/^\s*/)[0];
      const trailingWhitespace = originalText.match(/\s*$/)[0];
      textNode.nodeValue = `${leadingWhitespace}${translation}${trailingWhitespace}`;
    } else {
      textNode.nodeValue = originalText;
    }
  }
  document.querySelectorAll(".ui-carousel-controls").forEach((controls) => {
    const gallery = controls.previousElementSibling;
    const title = gallery?.closest(".ui-design-card")?.querySelector("h4")?.textContent.trim();
    if (!title) return;
    const isThai = selectedLanguage === "th";
    controls.querySelector(".ui-carousel-previous")?.setAttribute(
      "aria-label",
      `${title}: ${isThai ? "ภาพก่อนหน้า" : "Previous image"}`,
    );
    controls.querySelector(".ui-carousel-next")?.setAttribute(
      "aria-label",
      `${title}: ${isThai ? "ภาพถัดไป" : "Next image"}`,
    );
    controls.querySelector(".ui-carousel-dots")?.setAttribute(
      "aria-label",
      `${title}: ${isThai ? "เลือกภาพ" : "Choose image"}`,
    );
    controls.querySelectorAll(".ui-carousel-dot").forEach((dot, index) => {
      dot.setAttribute(
        "aria-label",
        `${title}: ${isThai ? `ดูภาพ ${index + 1} จาก ${controls.querySelectorAll(".ui-carousel-dot").length}` : `View image ${index + 1} of ${controls.querySelectorAll(".ui-carousel-dot").length}`}`,
      );
    });
    const activeIndex = Array.from(controls.querySelectorAll(".ui-carousel-dot"))
      .findIndex((dot) => dot.getAttribute("aria-current") === "true");
    const status = controls.querySelector('[aria-live="polite"]');
    if (status && activeIndex >= 0) {
      status.textContent = isThai
        ? `ภาพ ${activeIndex + 1} จาก ${controls.querySelectorAll(".ui-carousel-dot").length}`
        : `Image ${activeIndex + 1} of ${controls.querySelectorAll(".ui-carousel-dot").length}`;
    }
    gallery.setAttribute("aria-label", `${title}: ${isThai ? "ภาพหน้าจอ" : "Screenshots"}`);
  });
}

const storedLanguage = localStorage.getItem("portfolio-language");
applyLanguage(storedLanguage === "en" || storedLanguage === "th"
  ? storedLanguage
  : document.documentElement.lang);

languageToggle.addEventListener("click", () => {
  const nextLanguage = document.documentElement.lang === "th" ? "en" : "th";
  localStorage.setItem("portfolio-language", nextLanguage);
  applyLanguage(nextLanguage);
});

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

document.querySelectorAll(".ui-design-card .sketchup-gallery").forEach((gallery) => {
  const slides = Array.from(gallery.querySelectorAll("a"));
  if (!slides.length) return;

  const card = gallery.closest(".ui-design-card");
  const title = card.querySelector("h4").textContent.trim();
  const controls = document.createElement("div");
  controls.className = "ui-carousel-controls";

  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "ui-carousel-arrow ui-carousel-previous";
  previous.setAttribute("aria-label", `${title}: ${document.documentElement.lang === "th" ? "ภาพก่อนหน้า" : "Previous image"}`);
  previous.textContent = "←";

  const dots = document.createElement("div");
  dots.className = "ui-carousel-dots";
  dots.setAttribute("role", "group");
  dots.setAttribute("aria-label", `${title}: ${document.documentElement.lang === "th" ? "เลือกภาพ" : "Choose image"}`);

  const next = document.createElement("button");
  next.type = "button";
  next.className = "ui-carousel-arrow ui-carousel-next";
  next.setAttribute("aria-label", `${title}: ${document.documentElement.lang === "th" ? "ภาพถัดไป" : "Next image"}`);
  next.textContent = "→";

  const status = document.createElement("span");
  status.className = "sr-only";
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");

  let activeIndex = 0;
  const dotButtons = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "ui-carousel-dot";
    dot.setAttribute("aria-label", `${title}: ${document.documentElement.lang === "th" ? `ดูภาพ ${index + 1} จาก ${slides.length}` : `View image ${index + 1} of ${slides.length}`}`);
    dot.addEventListener("click", () => showSlide(index));
    dots.append(dot);
    return dot;
  });

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
      dotButtons[slideIndex].setAttribute("aria-current", String(slideIndex === activeIndex));
    });
    status.textContent = document.documentElement.lang === "th"
      ? `ภาพ ${activeIndex + 1} จาก ${slides.length}`
      : `Image ${activeIndex + 1} of ${slides.length}`;
  }

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
  controls.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  controls.append(previous, dots, next, status);
  gallery.after(controls);
  gallery.setAttribute("role", "group");
  gallery.setAttribute("aria-label", `${title}: ${document.documentElement.lang === "th" ? "ภาพหน้าจอ" : "Screenshots"}`);
  showSlide(0);
});
