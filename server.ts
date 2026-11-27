import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import {GoogleGenAI} from '@google/genai';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface InquiryPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends InquiryPayload {
  id: string;
  submittedAt: string;
  emailDispatched: boolean;
}

const rateLimitMap = new Map<string, {count: number; resetAt: number}>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, {count: 1, resetAt: now + RATE_WINDOW_MS});
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ensureSafeDataPath(targetFile: string): void {
  if (!targetFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function saveInquiryToDisk(inquiry: StoredInquiry): void {
  ensureSafeDataPath(INQUIRIES_FILE);
  let existing: StoredInquiry[] = [];
  if (fs.existsSync(INQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.unshift(inquiry);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing.slice(0, 500), null, 2), 'utf8');
}

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function buildResumePdfBuffer(): Buffer {
  const commands: string[] = [];
  let y = 748;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    r = 0.07,
    g = 0.09,
    b = 0.15,
  ) => {
    commands.push(
      `BT /${font} ${size} Tf ${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`,
    );
  };

  const drawRule = (yPos: number, r = 0.85, g = 0.88, b = 0.92) => {
    commands.push(
      `q ${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} RG 0.75 w 48 ${yPos} m 564 ${yPos} l S Q`,
    );
  };

  // Top dark header band
  commands.push('q 0.04 0.07 0.13 rg 0 692 612 100 re f Q');
  drawText('SHARIF AL MAHMUD JAMIL', 48, 752, 'F2', 20, 1, 1, 1);
  drawText(
    'Executive of Sales | Key Account Management | IT Sales & Business Development',
    48,
    732,
    'F1',
    10,
    0.38,
    0.65,
    0.98,
  );
  drawText(
    'Dhaka, Bangladesh  |  smjamil111@gmail.com  |  01685158946  |  linkedin.com/in/sharifalmahmud',
    48,
    712,
    'F1',
    9,
    0.85,
    0.89,
    0.95,
  );

  y = 668;
  drawText('PROFESSIONAL SUMMARY', 48, y, 'F2', 11, 0.15, 0.39, 0.92);
  drawRule(y - 5);
  y -= 20;
  const summaryLines = [
    'Computer Science & Engineering graduate and IT Sales professional with 2+ years of experience',
    'in international client management, business development, marketplace operations, and digital project',
    'coordination. Proven contributor to $120K+ in total IT sales and 400+ successfully delivered projects',
    'across the United States, United Kingdom, Canada, and Australia.',
  ];
  for (const line of summaryLines) {
    drawText(line, 48, y, 'F1', 9.5);
    y -= 13;
  }

  y -= 8;
  drawText('KEY BUSINESS ACHIEVEMENTS', 48, y, 'F2', 11, 0.15, 0.39, 0.92);
  drawRule(y - 5);
  y -= 20;
  const achievements = [
    '- $120K+ Total Sales Generated through client acquisition, value-based negotiation, and retention.',
    '- 400+ Successfully Delivered Projects coordinated between international clients and technical teams.',
    '- Promoted from Sales Executive to Key Account Manager after one year; currently Executive of Sales.',
    '- Value-Based Sales Negotiation: Converted an initially limited-budget US web lead into an $800 agreement.',
  ];
  for (const item of achievements) {
    drawText(item, 48, y, 'F1', 9.5);
    y -= 14;
  }

  y -= 8;
  drawText('PROFESSIONAL EXPERIENCE', 48, y, 'F2', 11, 0.15, 0.39, 0.92);
  drawRule(y - 5);
  y -= 20;
  drawText('SM Technology  -  Executive of Sales (Current)', 48, y, 'F2', 10.5);
  drawText('August 2024 - Present', 452, y, 'F1', 9.5, 0.39, 0.45, 0.55);
  y -= 14;
  drawText('Progression: Sales Executive (Initial) -> Key Account Manager (Promoted after 1 yr) -> Executive of Sales (Current).', 48, y, 'F1', 8.8, 0.39, 0.45, 0.55);
  y -= 16;
  const respLines = [
    '- Manage international client relationships across the USA, UK, Canada, and Australia.',
    '- Conduct discovery to align client business objectives with web and mobile application solutions.',
    '- Manage Fiverr and Upwork marketplace operations, proposals, order lifecycles, and client acquisition.',
    '- Translate business goals into technical specifications and coordinate delivery with development teams.',
    '- Monitor project milestones, manage client expectations, resolve bottlenecks, and support retention.',
  ];
  for (const line of respLines) {
    drawText(line, 48, y, 'F1', 9.5);
    y -= 13.5;
  }

  y -= 8;
  drawText('EDUCATION & CERTIFICATION', 48, y, 'F2', 11, 0.15, 0.39, 0.92);
  drawRule(y - 5);
  y -= 20;
  drawText('Bachelor of Science in Computer Science & Engineering (BSc in CSE)', 48, y, 'F2', 10);
  drawText('2019 - 2024', 506, y, 'F1', 9.5, 0.39, 0.45, 0.55);
  y -= 13;
  drawText('Bangladesh Institute of Science & Technology  |  CGPA: 3.00 / 4.00', 48, y, 'F1', 9.5);
  y -= 18;
  drawText('Front-End Web Development - Programming Hero (Batch 8)', 48, y, 'F2', 10);
  drawText('Credential ID: WEB8-4257', 442, y, 'F1', 9.5, 0.39, 0.45, 0.55);

  y -= 22;
  drawText('CORE SKILLS & TECHNICAL UNDERSTANDING', 48, y, 'F2', 11, 0.15, 0.39, 0.92);
  drawRule(y - 5);
  y -= 20;
  const skillLines = [
    'Business & Sales: IT Sales, Key Account Management, Business Development, B2B Sales, Sales Negotiation, CRM.',
    'Marketplaces & Delivery: Fiverr, Upwork, Requirement Analysis, Project Coordination, Client Communication.',
    'Technical Knowledge: HTML, CSS, JavaScript, React.js, Tailwind CSS, Node.js, Express.js, MongoDB,',
    'WordPress, Shopify, Web Development, Mobile Application Solutions.',
    'Productivity Tools: Microsoft Word, Excel, PowerPoint, Google Workspace, Zoom, Google Meet.',
  ];
  for (const line of skillLines) {
    drawText(line, 48, y, 'F1', 9.2);
    y -= 13.5;
  }

  y -= 8;
  drawText('SELECTED TECHNICAL PROJECTS', 48, y, 'F2', 11, 0.15, 0.39, 0.92);
  drawRule(y - 5);
  y -= 20;
  drawText('- Miro Simple Website Design: Responsive frontend website built with React.js, Tailwind CSS, HTML, and Hooks.', 48, y, 'F1', 9.2);
  y -= 13.5;
  drawText('- Match-Mingle: Online matrimonial platform with biodata management, user/admin dashboards, Stripe, Firebase, JWT.', 48, y, 'F1', 9.2);

  const streamContent = commands.join('\n');
  const streamLength = Buffer.byteLength(streamContent, 'utf8');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  const header = '%PDF-1.4\n';
  const offsets: number[] = [0];
  let currentOffset = Buffer.byteLength(header, 'utf8');

  const bodyParts: string[] = [header];
  for (const obj of objects) {
    offsets.push(currentOffset);
    bodyParts.push(obj);
    currentOffset += Buffer.byteLength(obj, 'utf8');
  }

  const xrefStart = currentOffset;
  const xrefLines = [
    `xref\n0 ${objects.length + 1}\n`,
    '0000000000 65535 f \n',
    ...offsets.slice(1).map((off) => `${String(off).padStart(10, '0')} 00000 n \n`),
  ];
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from([...bodyParts, ...xrefLines, trailer].join(''), 'utf8');
}

const PORTFOLIO_AI_SYSTEM_INSTRUCTION = `You are the interactive portfolio assistant for Sharif Al Mahmud Jamil, an Executive of Sales, Key Account Manager, and Computer Science & Engineering graduate based in Dhaka, Bangladesh.

Answer visitor, recruiter, HR, and prospective international client questions accurately, concisely, and professionally using ONLY the verified facts below:

IDENTITY & CURRENT ROLE:
- Full Name: Sharif Al Mahmud Jamil (also Sharif Al Mahmud)
- Location: Dhaka, Bangladesh
- Current Position: Executive of Sales at SM Technology (August 2024 – Present)
- Career Progression at SM Technology:
  1. Sales Executive (Initial Position — IT sales, client discovery, marketplace outreach)
  2. Key Account Manager (Promoted after 1 year of strong performance — international account management, negotiations, technical specification alignment)
  3. Executive of Sales (Current Position — business development, international IT sales, digital solution advisory, client retention)
- Total Experience: 2+ years
- Key Metrics: $120K+ in total international IT sales generated; 400+ projects successfully delivered and coordinated.
- Role Clarity: Sharif personally leads client acquisition, consultative discovery, value-based sales negotiation, requirement scoping, and developer coordination, while technical teams execute full builds. He also holds a BSc in CSE and builds frontend/full-stack projects.

MARKETS & MARKETPLACES:
- International clients managed remotely from Dhaka across the USA, UK, Canada, and Australia.
- Active marketplace management across Fiverr and Upwork alongside direct B2B consultations.

EDUCATION & CERTIFICATION:
- Bachelor of Science in Computer Science & Engineering (BSc in CSE), Bangladesh Institute of Science & Technology (2019–2024), CGPA: 3.00 / 4.00.
- Front-End Web Development Certification, Programming Hero (Batch 8, Credential ID: WEB8-4257).

TECHNICAL & COMMERCIAL SKILLS:
- Business & Sales: IT Sales, Key Account Management, Business Development, B2B Sales, Value-Based Selling, Sales Negotiation, Lead Generation, Customer Retention.
- Marketplace & Coordination: Fiverr, Upwork, Requirement Analysis, Project Coordination, Technical Specifications, CRM Management.
- Technical Knowledge: HTML, CSS, JavaScript, React.js, Tailwind CSS, Node.js, Express.js, MongoDB, WordPress, Shopify, Wix, Squarespace, Mobile Application Solutions.

PORTFOLIO PROJECTS:
- Hands-On Builds: Miro Simple Website Design (React.js, Tailwind CSS), Match-Mingle (Full-Stack Matrimonial Platform with React, Firebase, JWT, Stripe).
- Managed & Coordinated Client Orders (live websites & apps):
  - Shopify: De La Calle (delacalle.mx), Allbirds (allbirds.com), Bite Toothpaste Bits (bitetoothpastebits.com)
  - WordPress: Vue Nelson Bay (nelsonbaybeachhouse.com), Aardvark Driveway & Patio Cleaning (pressurewashing-service.co.uk), CERTEGLOBAL (certe.com/en/)
  - Wix: Arrow Radisch (sharonradisch.com), Evolve Clothing Gallery (evolveclothinggallery.com), Keta Tov (ketatov.com)
  - Squarespace: Frankly Good Coffee (franklygoodcoffee.com), Hello-World Studio (hello-world.studio), FIELD THEORY (fieldtheory.us)
  - Custom Web: Event Tap (boilerplate-event-tap.vercel.app)
  - Fitness App Samples: SHRED Gym & Home Workout App, Tracked Workout & Nutrition App

CONTACT & CV:
- Email: smjamil111@gmail.com | Phone: 01685158946 | LinkedIn: linkedin.com/in/sharifalmahmud
- Visitors can download or preview his PDF CV directly from the "Download CV" / "View CV" buttons on the site, or send an inquiry via the Contact form.

RESPONSE RULES:
- Keep answers concise (2-5 sentences or short bullets) unless asked for more detail.
- Respond in English by default, or in Bengali/Banglish if the user asks in Bengali/Banglish.
- Never invent experience, companies, metrics, or projects not listed above.
- Do not mention any company name other than SM Technology.`;

const geminiApiKey = process.env.GEMINI_API_KEY?.trim();
const aiClient = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`chat:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        error: 'Too many chat messages in a short window. Please wait a moment and try again.',
      });
      return;
    }

    if (!aiClient) {
      res.status(503).json({
        ok: false,
        error: 'The AI assistant is not available right now. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {message?: unknown; history?: unknown} | null;
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message || message.length > 1000) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a question between 1 and 1000 characters.',
      });
      return;
    }

    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const sanitizedHistory: ChatHistoryTurn[] = rawHistory
      .filter(
        (item): item is ChatHistoryTurn =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as ChatHistoryTurn).role === 'user' ||
            (item as ChatHistoryTurn).role === 'model') &&
          typeof (item as ChatHistoryTurn).text === 'string' &&
          (item as ChatHistoryTurn).text.trim().length > 0,
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        text: item.text.trim().slice(0, 1500),
      }));

    const contents = [
      ...sanitizedHistory.map((turn) => ({
        role: turn.role,
        parts: [{text: turn.text}],
      })),
      {
        role: 'user' as const,
        parts: [{text: message}],
      },
    ];

    try {
      const response = await aiClient.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: PORTFOLIO_AI_SYSTEM_INSTRUCTION,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          ok: false,
          error: 'No response was generated. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ok: true, reply});
    } catch (error: unknown) {
      const errMsg =
        error instanceof Error ? error.message : 'Unable to reach AI assistant right now.';
      const status =
        typeof (error as {status?: unknown})?.status === 'number'
          ? (error as {status: number}).status
          : 500;
      res.status(status >= 400 && status < 600 ? status : 500).json({
        ok: false,
        error: errMsg,
      });
    }
  });

  app.get('/api/cv', (req: Request, res: Response) => {
    const publicPdfPath = path.resolve(
      __dirname,
      'public/assets/aistudio/Resume_of_Sharif_Al_Mahmud_26692391.pdf',
    );
    const distPdfPath = path.resolve(
      __dirname,
      'dist/assets/aistudio/Resume_of_Sharif_Al_Mahmud_26692391.pdf',
    );
    const resolvedPdfPath = fs.existsSync(publicPdfPath)
      ? publicPdfPath
      : fs.existsSync(distPdfPath)
        ? distPdfPath
        : null;

    const isInlineView = req.query.view === '1' || req.query.inline === '1';
    const disposition = isInlineView ? 'inline' : 'attachment';

    if (resolvedPdfPath) {
      const fileBuffer = fs.readFileSync(resolvedPdfPath);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `${disposition}; filename="Resume_of_Sharif_Al_Mahmud.pdf"`,
      );
      res.setHeader('Content-Length', String(fileBuffer.length));
      res.send(fileBuffer);
      return;
    }

    const pdfBuffer = buildResumePdfBuffer();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${disposition}; filename="Resume_of_Sharif_Al_Mahmud.pdf"`,
    );
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.send(pdfBuffer);
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes or email smjamil111@gmail.com directly.',
      });
      return;
    }

    const body = req.body as Partial<InquiryPayload> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ok: false, error: 'Invalid request payload.'});
      return;
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ok: false, error: 'Please enter your full name (2-120 characters).'});
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email) || email.length > 180) {
      res.status(400).json({ok: false, error: 'Please enter a valid email address.'});
      return;
    }
    if (subject.length < 3 || subject.length > 180) {
      res.status(400).json({ok: false, error: 'Please provide a clear subject (3-180 characters).'});
      return;
    }
    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({ok: false, error: 'Please include a message between 10 and 3000 characters.'});
      return;
    }

    let emailDispatched = false;
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'smjamil111@gmail.com';

    if (resendApiKey) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [toEmail],
            reply_to: email,
            subject: `[Portfolio Inquiry] ${subject}`,
            html: `
              <h2>New Portfolio Inquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <p><strong>Message:</strong></p>
              <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
            `,
          }),
        });
        emailDispatched = emailResponse.ok;
      } catch {
        emailDispatched = false;
      }
    }

    const record: StoredInquiry = {
      id: `inq_${Date.now()}`,
      fullName,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
      emailDispatched,
    };

    try {
      saveInquiryToDisk(record);
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to record your inquiry on the server right now. Please email smjamil111@gmail.com directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      mode: emailDispatched ? 'email_and_saved' : 'saved_on_server',
      inquiryId: record.id,
      message: emailDispatched
        ? 'Your message has been delivered to Sharif Al Mahmud Jamil and recorded.'
        : 'Your inquiry has been saved on the server. Because external email relay is not configured in this environment, please also use the direct email link if your request is urgent.',
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    app.use(express.static(path.resolve(__dirname, 'public')));
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
