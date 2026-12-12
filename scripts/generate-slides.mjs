import fs from 'node:fs';
import path from 'node:path';
import PptxGenJS from 'pptxgenjs';

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 inches
pptx.author = 'Rachhy';
pptx.title = 'FocusNest — UX/UI Prototype Presentation';
pptx.subject = 'Royal University of Phnom Penh — UX/UI Course';

// Clean White + RUPP ITE Blue-Cyan Palette (Matches Reference PDF)
const C = {
  white: 'FFFFFF',
  ink: '0A1628',
  body: '1E293B',
  muted: '64748B',
  blueMain: '0077E6',
  blueBright: '00AEEF',
  blueDark: '0B4F8A',
  blueCheck: '0E5FD8',
  gearGhost: 'EDF3FC',
  goldPill: 'EED46B',
  borderSoft: 'CBD5E1',
};

const FONT = 'Segoe UI';

const screensDir =
  'C:/Users/Rachhy/.gemini/antigravity/brain/a7d43727-e63a-489c-8f3b-966dcd6a5abb/scratch/screens';
const matrixImgPath =
  'C:/Users/Rachhy/.gemini/antigravity/brain/a7d43727-e63a-489c-8f3b-966dcd6a5abb/.user_uploaded/media_1796977990517_140beffc.png';

const hasMatrix = fs.existsSync(matrixImgPath);

function addGearAccent(slide, x, y, size, color, holeColor = C.white) {
  slide.addShape(pptx.ShapeType.star12, {
    x,
    y,
    w: size,
    h: size,
    fill: { color },
    line: { color },
  });
  const inner = size * 0.48;
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + (size - inner) / 2,
    y: y + (size - inner) / 2,
    w: inner,
    h: inner,
    fill: { color: holeColor },
    line: { color: holeColor },
  });
}

function addStandardDecor(slide) {
  slide.background = { color: C.white };
  addGearAccent(slide, 4.9, -1.5, 3.1, C.gearGhost);
  addGearAccent(slide, 6.2, 5.7, 3.6, C.gearGhost);
  addGearAccent(slide, -0.75, 6.2, 1.85, C.blueBright);
  addGearAccent(slide, 7.1, 6.65, 1.85, C.blueMain);
}

/* ============================================================
   SLIDE 1: COVER SLIDE (RUPP ITE SIMPLE CLEAN STYLE + REAL MOBILE UI)
============================================================ */
{
  const s = pptx.addSlide();
  s.background = { color: C.white };

  addGearAccent(s, 5.0, -1.1, 4.6, C.gearGhost);
  addGearAccent(s, -1.2, 5.2, 3.0, C.gearGhost);
  addGearAccent(s, 5.7, 6.15, 2.35, C.blueMain);
  addGearAccent(s, 12.25, 3.4, 2.2, C.blueBright);

  // Top-left University / Department Header
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.55,
    y: 0.42,
    w: 0.85,
    h: 0.85,
    rectRadius: 0.16,
    fill: { color: C.blueDark },
    line: { color: C.blueDark },
  });
  s.addText('ITE', {
    x: 0.55,
    y: 0.44,
    w: 0.85,
    h: 0.8,
    align: 'center',
    valign: 'middle',
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: C.white,
  });

  s.addText('ROYAL UNIVERSITY OF PHNOM PENH', {
    x: 1.58,
    y: 0.45,
    w: 6.4,
    h: 0.4,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: C.ink,
  });
  s.addText('Information Technology Engineering', {
    x: 1.58,
    y: 0.85,
    w: 6.4,
    h: 0.35,
    fontFace: FONT,
    fontSize: 15,
    bold: true,
    color: C.body,
  });

  // Main Bold Uppercase Title
  s.addText('AVOID DISTRACTIONS,\nPLAY MUSIC & PLAN WELL', {
    x: 0.8,
    y: 2.05,
    w: 7.4,
    h: 2.0,
    fontFace: FONT,
    fontSize: 38,
    bold: true,
    color: C.ink,
    lineSpacingMultiple: 1.15,
  });

  // Bright Blue-Cyan Lecturer Pill
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.8,
    y: 4.5,
    w: 5.1,
    h: 0.72,
    rectRadius: 0.36,
    fill: { color: C.blueMain },
    line: { color: C.blueBright, width: 1 },
  });
  s.addText('LECTURER : KEOVIXHEAR OUK', {
    x: 0.8,
    y: 4.52,
    w: 5.1,
    h: 0.68,
    align: 'center',
    valign: 'middle',
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: C.white,
    charSpacing: 0.8,
  });

  // Bottom-left Presenter & Course
  s.addText('Presented By :', {
    x: 0.8,
    y: 5.88,
    w: 2.6,
    h: 0.3,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.ink,
  });
  s.addText('RACHHY', {
    x: 0.8,
    y: 6.2,
    w: 2.6,
    h: 0.4,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: C.ink,
  });

  s.addText('Course :', {
    x: 3.7,
    y: 5.88,
    w: 2.2,
    h: 0.3,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.ink,
  });
  s.addText('UX/UI', {
    x: 3.7,
    y: 6.2,
    w: 2.2,
    h: 0.4,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: C.ink,
  });

  // Right-Side Real Mobile App Screenshot!
  const coverMobile = path.join(screensDir, 'mobile-dashboard.png');
  if (fs.existsSync(coverMobile)) {
    s.addImage({
      path: coverMobile,
      x: 8.65,
      y: 0.55,
      w: 3.55,
      h: 6.45,
      sizing: { type: 'contain', w: 3.55, h: 6.45 },
    });
  }

  s.addNotes(
    'Hello teacher and classmates. My name is Rachhy. Today I am presenting FocusNest — my UX/UI prototype designed to help students avoid distractions, play focus music, and plan what to do well.'
  );
}

/* ============================================================
   SLIDE 2: CONTENT (SUPER SIMPLE — EXACT PDF STYLE)
============================================================ */
{
  const s = pptx.addSlide();
  addStandardDecor(s);

  s.addText('Content', {
    x: 4.6,
    y: 1.35,
    w: 4.5,
    h: 0.9,
    fontFace: FONT,
    fontSize: 44,
    bold: true,
    color: C.ink,
  });

  s.addText(
    [
      { text: '•  Introduction\n', options: { breakLine: true } },
      { text: '•  Explain UI\n', options: { breakLine: true } },
      { text: '•  Live Demo', options: {} },
    ],
    {
      x: 4.6,
      y: 2.95,
      w: 5.0,
      h: 2.4,
      fontFace: FONT,
      fontSize: 28,
      bold: true,
      color: C.ink,
      lineSpacingMultiple: 1.5,
    }
  );

  s.addNotes(
    'Here is our short agenda: a quick introduction to the problem, walking through the 4 real UI screens, and a quick live demo.'
  );
}

/* ============================================================
   SLIDE 3: INTRODUCTION — 4 CHECKMARKS + MATRIX + LINK PILL
============================================================ */
{
  const s = pptx.addSlide();
  addStandardDecor(s);

  s.addText('How can we stay focused while studying ?', {
    x: 0.8,
    y: 0.55,
    w: 11.733,
    h: 0.75,
    align: 'center',
    fontFace: FONT,
    fontSize: 30,
    bold: true,
    color: C.ink,
  });

  const points = [
    'Avoid distracting things near your desk and phone',
    'Play focus music (Ambient, MP3, YouTube) to enhance work',
    'List down what to do well with priority and focus time',
    'Track your study readiness and completed sessions',
  ];

  points.forEach((pt, i) => {
    const y = 2.0 + i * 0.92;
    s.addShape(pptx.ShapeType.ellipse, {
      x: 1.15,
      y,
      w: 0.58,
      h: 0.58,
      fill: { color: C.blueCheck },
      line: { color: C.blueCheck },
    });
    s.addText('✓', {
      x: 1.15,
      y: y + 0.02,
      w: 0.58,
      h: 0.54,
      align: 'center',
      valign: 'middle',
      fontFace: FONT,
      fontSize: 20,
      bold: true,
      color: C.white,
    });
    s.addText(pt, {
      x: 1.92,
      y: y + 0.04,
      w: 5.5,
      h: 0.5,
      valign: 'middle',
      fontFace: FONT,
      fontSize: 15.5,
      color: C.ink,
    });
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 7.75,
    y: 1.9,
    w: 4.95,
    h: 3.75,
    rectRadius: 0.22,
    fill: { color: C.white },
    line: { color: C.blueBright, width: 2 },
  });
  if (hasMatrix) {
    s.addImage({
      path: matrixImgPath,
      x: 7.88,
      y: 2.02,
      w: 4.7,
      h: 3.5,
      sizing: { type: 'contain', w: 4.7, h: 3.5 },
    });
  }

  s.addShape(pptx.ShapeType.roundRect, {
    x: 2.15,
    y: 6.1,
    w: 4.75,
    h: 0.62,
    rectRadius: 0.31,
    fill: { color: C.goldPill },
    line: { color: C.goldPill },
  });
  s.addText('Link to Live UI Prototype (FocusNest)', {
    x: 2.15,
    y: 6.12,
    w: 4.75,
    h: 0.58,
    align: 'center',
    valign: 'middle',
    fontFace: FONT,
    fontSize: 15,
    bold: true,
    underline: true,
    color: C.ink,
    hyperlink: { url: 'http://localhost:5173/' },
  });

  s.addNotes(
    'From our matrix, I picked the top-left solution: avoid distractions near you, play music to enhance work, and list down what to do well.'
  );
}

/* ============================================================
   HELPER FOR REAL UI SCREENSHOT SLIDES (SLIDES 4-7)
   Shows BOTH Real Desktop UI (left) + Real Mobile Phone UI (right)
============================================================ */
function addRealScreenSlide({ heading, subtitle, desktopImg, mobileImg, notes }) {
  const s = pptx.addSlide();
  addStandardDecor(s);

  // Clean Centered Heading (Matches classmate PDF: "First Screen", etc.)
  s.addText(heading, {
    x: 0.8,
    y: 0.22,
    w: 11.733,
    h: 0.58,
    align: 'center',
    fontFace: FONT,
    fontSize: 30,
    bold: true,
    color: C.ink,
  });

  s.addText(subtitle, {
    x: 0.8,
    y: 0.78,
    w: 11.733,
    h: 0.32,
    align: 'center',
    fontFace: FONT,
    fontSize: 13,
    bold: true,
    color: C.blueMain,
  });

  // Left: Crisp Real Desktop Screenshot inside subtle framed shadow card
  const desktopPath = path.join(screensDir, desktopImg);
  if (fs.existsSync(desktopPath)) {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.62,
      y: 1.25,
      w: 8.78,
      h: 5.52,
      rectRadius: 0.14,
      fill: { color: C.white },
      line: { color: C.borderSoft, width: 1.5 },
      shadow: {
        type: 'outer',
        color: '0F172A',
        blur: 14,
        offset: 4,
        angle: 90,
        opacity: 0.14,
      },
    });
    s.addImage({
      path: desktopPath,
      x: 0.7,
      y: 1.33,
      w: 8.62,
      h: 5.36,
      sizing: { type: 'contain', w: 8.62, h: 5.36 },
    });
  }

  // Right: Crisp Real Mobile Phone Screenshot
  const mobilePath = path.join(screensDir, mobileImg);
  if (fs.existsSync(mobilePath)) {
    s.addImage({
      path: mobilePath,
      x: 9.65,
      y: 1.18,
      w: 3.15,
      h: 5.72,
      sizing: { type: 'contain', w: 3.15, h: 5.72 },
    });
  }

  // Subtle captions underneath
  s.addText('Desktop Web UI', {
    x: 0.62,
    y: 6.86,
    w: 8.78,
    h: 0.28,
    align: 'center',
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.muted,
  });
  s.addText('Mobile App UI', {
    x: 9.65,
    y: 6.86,
    w: 3.15,
    h: 0.28,
    align: 'center',
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.muted,
  });

  s.addNotes(notes);
}

/* ============================================================
   SLIDES 4-7: REAL FOCUSNEST SCREENSHOTS (DESKTOP + MOBILE)
============================================================ */
addRealScreenSlide({
  heading: 'First Screen',
  subtitle: 'Overview Dashboard — Readiness Score, Focus Chart & Pinned Goal',
  desktopImg: 'desktop-dashboard.png',
  mobileImg: 'mobile-dashboard.png',
  notes:
    'First Screen — Dashboard: Shows Study Readiness %, 7-day Focus Activity chart, Study Habit Status, Pinned Goal, and Quick Desk Check on both Desktop and Mobile.',
});

addRealScreenSlide({
  heading: 'Second Screen',
  subtitle: 'Study Plan — List Down What To Do Well (+ Add Plan Sheet)',
  desktopImg: 'desktop-tasks.png',
  mobileImg: 'mobile-tasks.png',
  notes:
    'Second Screen — Study Plan: Clean task list with priority and duration pills. Clicking + Add Plan in the top-right corner opens the Add Plan sheet.',
});

addRealScreenSlide({
  heading: 'Third Screen',
  subtitle: 'Distraction Shield — Avoid Distractions Near You & Block Apps',
  desktopImg: 'desktop-shield.png',
  mobileImg: 'mobile-shield.png',
  notes:
    'Third Screen — Distraction Shield: Physical desk checklist on the left and digital app blockers (TikTok, Instagram, Chat, Shorts) on the right.',
});

addRealScreenSlide({
  heading: 'Fourth Screen',
  subtitle: 'Focus & Music Studio — Timer + Ambient, Local MP3 & YouTube',
  desktopImg: 'desktop-studio.png',
  mobileImg: 'mobile-studio.png',
  notes:
    'Fourth Screen — Focus & Music Studio: Combines your active task and focus timer with Ambient soundscapes, local MP3 upload, and YouTube music playback.',
});

/* ============================================================
   SLIDE 8: THANK YOU (EXACT REFERENCE PDF STYLE)
============================================================ */
{
  const s = pptx.addSlide();
  s.background = { color: C.white };

  addGearAccent(s, 4.75, -1.35, 3.85, C.gearGhost);
  addGearAccent(s, -1.2, 5.15, 3.1, C.gearGhost);
  addGearAccent(s, 5.55, 6.1, 2.25, C.blueMain);

  s.addText('THANK\nYOU', {
    x: 2.5,
    y: 1.9,
    w: 8.333,
    h: 2.4,
    align: 'center',
    valign: 'middle',
    fontFace: FONT,
    fontSize: 64,
    bold: true,
    color: C.ink,
    lineSpacingMultiple: 1.02,
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 4.52,
    y: 4.55,
    w: 4.3,
    h: 0.72,
    rectRadius: 0.36,
    fill: { color: C.blueMain },
    line: { color: C.blueBright, width: 1 },
  });
  s.addText('For Your Attention', {
    x: 4.52,
    y: 4.57,
    w: 4.3,
    h: 0.68,
    align: 'center',
    valign: 'middle',
    fontFace: FONT,
    fontSize: 20,
    bold: true,
    color: C.white,
  });

  s.addNotes('Thank you teacher and classmates for your attention! I welcome your UI feedback and scoring.');
}

const outPath = path.resolve('FocusNest_Slides_v2.pptx');
await pptx.writeFile({ fileName: outPath });
console.log(`Generated deck with updated mobile header screenshots: ${outPath}`);
