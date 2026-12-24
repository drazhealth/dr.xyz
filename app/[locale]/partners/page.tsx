import { WaIcon } from "@/components/Icon";
import { Head, PageHero, Pic } from "@/components/ui";
import type { Locale } from "@/lib/i18n";
import { pageOf } from "@/lib/page";
import { site } from "@/lib/site";
import type { Metadata } from "next";

type P = { params: Promise<{ locale: string }> };
type B = { en: string; ar: string };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "ar" ? "شراكات المستشفيات" : "Hospital partnerships" };
}

const C = {
  eyebrow: { en: "Hospital partnership proposal", ar: "مقترح شراكة للمستشفيات" },
  title: { en: "Patient referrals to Bangkok.", ar: "إحالة المرضى إلى بانكوك." },
  lead: {
    en: "Specialist consultations for families from Iraq and the Gulf. We propose a Bangkok pilot for diabetes, obesity and bariatric care — with one Arabic-speaking coordinator for each family.",
    ar: "استشارات تخصصية للعائلات من العراق والخليج. نقترح برنامجاً تجريبياً في بانكوك لرعاية السكري والسمنة وجراحات السمنة، مع منسّق واحد يتحدث العربية لكل عائلة.",
  },
  propEyebrow: { en: "The proposal", ar: "المقترح" },
  propTitle: { en: "One coordinator for each family.", ar: "منسّق واحد لكل عائلة." },
  propText: {
    en: "With each patient’s consent, an Arabic-speaking coordinator would send your team the referral and the medical records you request — so your specialists can advise before the family books a trip.",
    ar: "بموافقة كل مريض، يرسل منسّق يتحدث العربية إلى فريقكم الإحالة والسجلات الطبية التي تطلبونها، ليتمكن أخصائيوكم من تقديم رأيهم قبل أن تحجز العائلة رحلتها.",
  },
  figsTitle: { en: "Experience behind the proposal", ar: "الخبرة التي يستند إليها المقترح" },
  flowEyebrow: { en: "Proposed Bangkok pilot", ar: "البرنامج التجريبي المقترح في بانكوك" },
  flowTitle: { en: "A specialist review before travel.", ar: "مراجعة تخصصية قبل السفر." },
  flowLead: {
    en: "Example: an Iraqi patient seeks a second opinion after bariatric surgery. The family wants to understand the likely cost and whether a trip to Bangkok is necessary.",
    ar: "مثال: مريض من العراق يطلب رأياً ثانياً بعد جراحة سمنة سابقة، وتريد العائلة أن تعرف التكلفة المتوقعة وما إذا كانت الرحلة إلى بانكوك ضرورية.",
  },
  colStage: { en: "Referral stage", ar: "مرحلة الإحالة" },
  colUs: { en: "Dr.xyz and the family", ar: "Dr.xyz والعائلة" },
  colYou: { en: "Your hospital in Bangkok", ar: "مستشفاكم في بانكوك" },
  fuEyebrow: { en: "AI and automation", ar: "الذكاء الاصطناعي والأتمتة" },
  fuTitle: { en: "Who follows up after an enquiry?", ar: "من يتابع بعد كل استفسار؟" },
  fuLead: {
    en: "Each week, both teams would review how many files were complete on first submission, how quickly the hospital replied and how many patients attended their appointments.",
    ar: "يراجع الفريقان كل أسبوع عدد الملفات المكتملة من أول إرسال، وسرعة ردّ المستشفى، وعدد المرضى الذين حضروا مواعيدهم.",
  },
  aiTitle: { en: "Where AI fits", ar: "أين يأتي دور الذكاء الاصطناعي" },
  aiText: {
    en: "We use AI to draft scripts for Arabic audiences. For the pilot, our staff would review each draft and your clinicians would approve the medical content. We would share patient records only through channels your hospital approves.",
    ar: "نستخدم الذكاء الاصطناعي لإعداد مسودات نصوص للجمهور العربي. في البرنامج التجريبي يراجع فريقنا كل مسودة ويعتمد أطباؤكم المحتوى الطبي، ولا نشارك سجلات المرضى إلا عبر القنوات التي يعتمدها مستشفاكم.",
  },
  expEyebrow: { en: "Network and experience", ar: "الشبكة والخبرة" },
  expTitle: { en: "Relationships built over 15 years.", ar: "علاقات بُنيت على مدى 15 عاماً." },
  nextEyebrow: { en: "Proposed next step", ar: "الخطوة التالية المقترحة" },
  nextTitle: { en: "A 30-minute meeting with your team.", ar: "اجتماع لمدة 30 دقيقة مع فريقكم." },
  nextText: {
    en: "Could we review one anonymised referral with your international patient team and a specialist in metabolic or bariatric care? We could agree on a records checklist, a target response time and one contact on each side.",
    ar: "هل يمكننا مراجعة إحالة واحدة مجهولة الهوية مع فريق المرضى الدوليين لديكم وأخصائي في أمراض الاستقلاب أو جراحة السمنة؟ يمكننا الاتفاق على قائمة بالسجلات المطلوبة، ووقت مستهدف للرد، وجهة تواصل واحدة لدى كل طرف.",
  },
  partnerContact: { en: "Partnership enquiries", ar: "استفسارات الشراكة" },
  patientContact: { en: "Bangkok patient coordination", ar: "تنسيق المرضى في بانكوك" },
  emailBtn: { en: "Email Don Adams", ar: "راسل دون آدامز" },
  role: { en: "Co-founder, Dr.xyz Global Healthcare", ar: "شريك مؤسس، Dr.xyz Global Healthcare" },
} satisfies Record<string, B>;

const FIGS: [string, B][] = [
  ["15", { en: "years of the team’s experience caring for patients with chronic conditions", ar: "عاماً من خبرة الفريق في رعاية مرضى الحالات المزمنة" }],
  ["≈10,000", { en: "unique patients each year at Don’s OXYZ centres alone", ar: "مريض فريد سنوياً في مراكز OXYZ التي يديرها دون وحدها" }],
  ["260+", { en: "Iraqi physicians in Don’s medical tourism network", ar: "طبيباً عراقياً في شبكة دون للسياحة العلاجية" }],
  ["30+", { en: "countries reached by the team’s digital campaigns", ar: "دولة وصلت إليها حملات الفريق الرقمية" }],
];

const FLOW: [B, B, B, B][] = [
  [
    { en: "Before travel", ar: "قبل السفر" },
    { en: "Specialist review", ar: "مراجعة تخصصية" },
    { en: "With consent, we help the patient submit the referring doctor’s question, the prior operation report and the records your team requests.", ar: "بموافقة المريض، نساعده على إرسال سؤال الطبيب المُحيل وتقرير العملية السابقة والسجلات التي يطلبها فريقكم." },
    { en: "Your specialist advises whether a visit is appropriate. Your team outlines the visit, estimates costs and lists exclusions.", ar: "يحدد أخصائيكم ما إذا كانت الزيارة مناسبة، ويوضح فريقكم خطة الزيارة والتكلفة التقديرية وما لا تشمله." },
  ],
  [
    { en: "In Bangkok", ar: "في بانكوك" },
    { en: "Consultation", ar: "الاستشارة" },
    { en: "We confirm the appointment, arrange Arabic interpretation with your office and help the patient prepare questions.", ar: "نؤكد الموعد، وننسق الترجمة العربية مع مكتبكم، ونساعد المريض على تحضير أسئلته." },
    { en: "Your clinician explains the findings and discusses available options with the patient. They agree on next steps together.", ar: "يشرح طبيبكم النتائج ويناقش الخيارات المتاحة مع المريض، ويتفقان معاً على الخطوات التالية." },
  ],
  [
    { en: "Back in Iraq", ar: "بعد العودة إلى العراق" },
    { en: "Follow-up", ar: "المتابعة" },
    { en: "With permission, we confirm that the patient’s usual doctor received the summary and knows whom to contact.", ar: "بإذن المريض، نتأكد من أن طبيبه المعتاد استلم الملخص ويعرف بمن يتواصل." },
    { en: "Your team provides a written summary, follow-up instructions and a point of contact for the referring doctor.", ar: "يقدّم فريقكم ملخصاً مكتوباً وتعليمات المتابعة وجهة تواصل للطبيب المُحيل." },
  ],
];

const FOLLOW: [B, B][] = [
  [{ en: "Assign a coordinator", ar: "تعيين منسّق" }, { en: "Our system would assign each family a coordinator to confirm their preferred language and set a follow-up date.", ar: "يعيّن نظامنا لكل عائلة منسّقاً يؤكد لغتها المفضلة ويحدد موعداً للمتابعة." }],
  [{ en: "Check the file", ar: "مراجعة الملف" }, { en: "If a report were missing, the coordinator would receive a reminder to contact the family before submitting the file.", ar: "إذا نقص تقرير ما، يتلقى المنسّق تذكيراً بالتواصل مع العائلة قبل إرسال الملف." }],
  [{ en: "Resolve delays", ar: "معالجة التأخير" }, { en: "If a response were overdue, the team lead would receive an alert and could ask the hospital contact for an update.", ar: "إذا تأخر الرد، يتلقى قائد الفريق تنبيهاً ويمكنه طلب تحديث من جهة التواصل في المستشفى." }],
];

const EXP: [string, B, B][] = [
  ["symposium", { en: "OXYZ International Symposium 2025", ar: "ندوة OXYZ الدولية 2025" }, { en: "A six-day event in Kuala Lumpur and Johor Bahru with the German–French Society for Thymus Therapy (DFGTT) as scientific partner: workshops, clinic visits and equipment demonstrations.", ar: "فعالية لستة أيام في كوالالمبور وجوهور بارو بشراكة علمية مع الجمعية الألمانية الفرنسية للعلاج بالغدة الزعترية (DFGTT): ورش عمل وزيارات للعيادات وعروض للأجهزة." }],
  ["planning-meeting", { en: "Hospital partnerships in Iraq", ar: "شراكات مع مستشفيات في العراق" }, { en: "Don works with Al-Hadarat Hospital, Al-Harthiya Centre, Al-Kafeel Specialized Hospital and Taiba Centre and Hospital, and has professional ties in Saudi Arabia and Lebanon.", ar: "يعمل دون مع مستشفى الحضارات ومركز الحارثية ومستشفى الكفيل التخصصي ومركز ومستشفى طيبة، وتربطه علاقات مهنية في السعودية ولبنان." }],
  ["germany-lab", { en: "Physician training in Germany", ar: "تدريب الأطباء في ألمانيا" }, { en: "Don delivered scientific lectures in Germany and organised training trips for physicians, who met local teams and toured laboratory facilities.", ar: "قدّم دون محاضرات علمية في ألمانيا ونظّم رحلات تدريبية للأطباء التقوا خلالها بالفرق المحلية وزاروا المختبرات." }],
  ["indonesia-expo", { en: "Medical travel outreach", ar: "التواصل في مجال السفر العلاجي" }, { en: "Don has referred patients from Indonesia and China for care abroad, and introduced families to care options at medical travel exhibitions.", ar: "أحال دون مرضى من إندونيسيا والصين للعلاج في الخارج، وعرّف العائلات بخيارات الرعاية في معارض السفر العلاجي." }],
];

export default async function Partners({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  const x = (b: B) => b[locale as Locale];
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.partnerships }]} eyebrow={x(C.eyebrow)} title={x(C.title)} lead={x(C.lead)} image="/images/story/team-history.webp" imageAlt="Don Adams with the OXYZ team">
        <div className="actions">
          <a className="btn" href={`mailto:${site.partnerEmail}?subject=${encodeURIComponent("Dr.xyz hospital partnership")}`}>
            {x(C.emailBtn)}
          </a>
          <a className="btn btn--ghost" href={site.partnerPhoneHref} dir="ltr">
            {site.partnerPhone}
          </a>
        </div>
      </PageHero>

      <section className="section wrap">
        <Head eyebrow={x(C.propEyebrow)} title={x(C.propTitle)} lead={x(C.propText)} />
        <div className="figs">
          {FIGS.map(([n, l], i) => (
            <div key={n} className="reveal" style={{ ["--d" as string]: i }}>
              <b dir="ltr">{n}</b>
              <span>{x(l)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap">
          <Head eyebrow={x(C.flowEyebrow)} title={x(C.flowTitle)} lead={x(C.flowLead)} />
          <div className="flow" role="table">
            <div className="flow__row flow__row--head" role="row">
              <span role="columnheader">{x(C.colStage)}</span>
              <span role="columnheader">{x(C.colUs)}</span>
              <span role="columnheader">{x(C.colYou)}</span>
            </div>
            {FLOW.map(([stage, name, us, you], i) => (
              <div key={i} className="flow__row reveal" role="row">
                <div role="cell">
                  <em>{x(stage)}</em>
                  <b>{x(name)}</b>
                </div>
                <p role="cell" data-label={x(C.colUs)}>
                  {x(us)}
                </p>
                <p role="cell" data-label={x(C.colYou)}>
                  {x(you)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Head eyebrow={x(C.fuEyebrow)} title={x(C.fuTitle)} lead={x(C.fuLead)} />
        <ol className="steps steps--light">
          {FOLLOW.map(([h, p], i) => (
            <li key={i} className="reveal" style={{ ["--d" as string]: i }}>
              <span dir="ltr">{String(i + 1).padStart(2, "0")}</span>
              <h3>{x(h)}</h3>
              <p>{x(p)}</p>
            </li>
          ))}
        </ol>
        <div className="callout reveal">
          <b>{x(C.aiTitle)}</b>
          <p>{x(C.aiText)}</p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <Head eyebrow={x(C.expEyebrow)} title={x(C.expTitle)} />
          <div className="album album--text">
            {EXP.map(([f, h, p], i) => (
              <figure key={f} className="reveal" style={{ ["--d" as string]: i % 2 }}>
                <Pic src={`/images/story/${f}.webp`} alt={x(h)} sizes="(min-width: 900px) 50vw, 100vw" />
                <figcaption>
                  <b>{x(h)}</b>
                  {x(p)}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="partner partner--big reveal">
          <div>
            <p className="eyebrow">{x(C.nextEyebrow)}</p>
            <h2 className="h2">{x(C.nextTitle)}</h2>
            <p className="lead">{x(C.nextText)}</p>
          </div>
          <div className="contact-cards">
            <div>
              <span>{x(C.partnerContact)}</span>
              <b>Don Adams</b>
              <small>{x(C.role)}</small>
              <a href={`mailto:${site.partnerEmail}`}>{site.partnerEmail}</a>
              <a href={site.partnerPhoneHref} dir="ltr">
                {site.partnerPhone}
              </a>
            </div>
            <div>
              <span>{x(C.patientContact)}</span>
              <a href={site.phoneHref} dir="ltr">
                {site.phone}
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="wa-link">
                <WaIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
