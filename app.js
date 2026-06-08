const form = document.getElementById("projectForm");
const emptyState = document.getElementById("emptyState");
const resultArea = document.getElementById("resultArea");
const marketingResult = document.getElementById("marketingResult");
const videoResult = document.getElementById("videoResult");
const copyBtn = document.getElementById("copyBtn");
const saveBtn = document.getElementById("saveBtn");
const savedList = document.getElementById("savedList");

const goMarketing = document.getElementById("goMarketing");
const goVideo = document.getElementById("goVideo");
const goPortfolio = document.getElementById("goPortfolio");

let currentProject = null;

function scrollAndFlash(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  if (sectionId === "marketingCard" || sectionId === "videoCard") {
    const isHidden = resultArea.classList.contains("hidden");

    if (isHidden) {
      document.getElementById("resultSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      emptyState.classList.add("flash");

      setTimeout(() => {
        emptyState.classList.remove("flash");
      }, 1200);

      return;
    }
  }

  target.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  target.classList.add("flash");

  setTimeout(() => {
    target.classList.remove("flash");
  }, 1200);
}

goMarketing.addEventListener("click", () => {
  scrollAndFlash("marketingCard");
});

goVideo.addEventListener("click", () => {
  scrollAndFlash("videoCard");
});

goPortfolio.addEventListener("click", () => {
  scrollAndFlash("savedSection");
});

function getFormData() {
  return {
    productName: document.getElementById("productName").value.trim(),
    target: document.getElementById("target").value.trim(),
    platform: document.getElementById("platform").value,
    goal: document.getElementById("goal").value,
    tone: document.getElementById("tone").value,
    videoStyle: document.getElementById("videoStyle").value,
    message: document.getElementById("message").value.trim() || "브랜드의 가치를 쉽고 매력적으로 전달한다."
  };
}

function createMarketingCopy(data) {
  return `광고 헤드라인
"${data.productName}, ${data.target}의 니즈를 빠르게 찾는 선택"

SNS 메인 카피
클릭 딸깍의 시대.
${data.target}에게 필요한 ${data.productName}의 가치를 ${data.tone} 톤으로 전달합니다.

${data.productName}은 ${data.message}
복잡하게 고민하지 않고, 필요한 정보를 빠르게 찾고 행동하게 만드는 광고 메시지입니다.

CTA 문구
- 지금 바로 확인하기
- 나에게 맞는 정보 찾기
- 빠르게 검색하고 선택하기

A/B 테스트 카피
A안: ${data.productName}, 필요한 순간 가장 빠르게 만나는 선택.
B안: ${data.target}을 위한 AI 검색형 광고 콘텐츠.

추천 해시태그
#AI검색 #${data.productName.replace(/\s/g, "")} #${data.platform.replace(/\s/g, "")} #마케팅카피 #광고기획 #영상프롬프트`;
}

function createVideoPrompt(data) {
  return `15초 광고 영상 구성

Scene 1. Hook / 0-3초
빠르게 검색하고 선택하는 시대를 보여준다.
사용자가 복잡한 정보 속에서 원하는 답을 찾으려는 장면.
자막: "클릭 딸깍의 시대, 아직도 오래 찾고 있나요?"

Scene 2. Need / 3-7초
${data.target}의 니즈가 화면에 키워드처럼 떠오른다.
검색창, 카드 UI, 빠른 전환 그래픽을 활용한다.
자막: "니즈에 맞게, 더 빠르게."

Scene 3. Solution / 7-12초
${data.productName}이 해결책으로 등장한다.
${data.message}
광고 목적: ${data.goal}

Scene 4. CTA / 12-15초
제품 또는 서비스 화면을 중심으로 마무리한다.
자막: "빠르게 찾고, 바로 선택하세요."

영상 생성 AI 프롬프트
Create a ${data.videoStyle} style short advertisement about ${data.productName}.
The concept is fast AI search that matches user needs instantly.
Target audience is ${data.target}. Mood is ${data.tone}.
Show a user searching for what they need, dynamic keyword cards, clean UI motion, quick transitions, and a final product/service reveal.
Modern digital advertising style, sleek composition, clear typography, high-quality commercial look, smooth camera movement.

Negative:
low quality, blurry, unreadable text, messy layout, distorted UI, broken hands, unnatural face, excessive camera shake, overexposed, random logo, chaotic background

BGM / SFX 추천
- BGM: 빠르고 세련된 디지털 광고 음악
- SFX: 클릭음, 검색창 타이핑음, UI 전환음, 마지막 CTA 임팩트 사운드`;
}

function generateProject(data) {
  const marketing = createMarketingCopy(data);
  const video = createVideoPrompt(data);

  return {
    id: Date.now(),
    title: data.productName,
    platform: data.platform,
    target: data.target,
    createdAt: new Date().toLocaleString("ko-KR"),
    marketing,
    video
  };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = getFormData();
  currentProject = generateProject(data);

  marketingResult.textContent = currentProject.marketing;
  videoResult.textContent = currentProject.video;

  emptyState.classList.add("hidden");
  resultArea.classList.remove("hidden");

  document.getElementById("resultSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

copyBtn.addEventListener("click", async () => {
  if (!currentProject) return;

  const text = `[마케팅 카피]\n${currentProject.marketing}\n\n[영상 프롬프트]\n${currentProject.video}`;

  try {
    await navigator.clipboard.writeText(text);
    alert("결과가 복사되었습니다.");
  } catch (error) {
    alert("복사에 실패했습니다. 브라우저 권한을 확인해주세요.");
  }
});

saveBtn.addEventListener("click", () => {
  if (!currentProject) return;

  const savedProjects = JSON.parse(localStorage.getItem("savedProjects")) || [];
  savedProjects.unshift(currentProject);
  localStorage.setItem("savedProjects", JSON.stringify(savedProjects));

  renderSavedProjects();
  alert("프로젝트가 저장되었습니다.");

  document.getElementById("savedSection").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

function renderSavedProjects() {
  const savedProjects = JSON.parse(localStorage.getItem("savedProjects")) || [];

  if (savedProjects.length === 0) {
    savedList.innerHTML = `<p class="empty-message">아직 저장된 프로젝트가 없습니다. 생성 결과를 저장하면 이곳에 카드로 표시됩니다.</p>`;
    return;
  }

  savedList.innerHTML = savedProjects.map(project => `
    <article class="saved-card">
      <h3>${project.title}</h3>
      <p>
        플랫폼: ${project.platform}<br>
        타겟: ${project.target}<br>
        생성일: ${project.createdAt}
      </p>
      <button class="delete-btn" onclick="deleteProject(${project.id})">삭제</button>
    </article>
  `).join("");
}

function deleteProject(id) {
  const savedProjects = JSON.parse(localStorage.getItem("savedProjects")) || [];
  const filteredProjects = savedProjects.filter(project => project.id !== id);
  localStorage.setItem("savedProjects", JSON.stringify(filteredProjects));
  renderSavedProjects();
}

renderSavedProjects();
