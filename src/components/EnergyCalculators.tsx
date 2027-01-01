import { useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { BatteryCharging, CloudSun, Sun } from 'lucide-react'

const box = 'w-full rounded-lg bg-secondary px-3 py-2.5 text-foreground outline-none ring-1 ring-border transition focus:ring-2 focus:ring-primary'
const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
const season = [0.6, 0.7, 0.85, 0.95, 1.05, 1.1, 1.1, 1.05, 0.95, 0.8, 0.65, 0.55]
const fmt = (n: number, d = 0) => (isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d }) : '—')

function Num({ label, value, set, step = 1, min = 0 }: { label: string; value: number; set: (n: number) => void; step?: number; min?: number }) {
  return (
    <label className="block text-sm font-medium">{label}
      <input dir="ltr" type="number" min={min} step={step} value={value} onChange={(e) => set(Math.max(min, Number(e.target.value) || 0))} className={box + ' mt-2 text-start'} />
    </label>
  )
}

function Result({ label, value, unit, tone = 'text-lime' }: { label: string; value: string; unit?: string; tone?: string }) {
  return (
    <div className="border-t border-border pt-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p dir="ltr" className={'mt-1 text-start font-display text-3xl font-black ' + tone}>{value}<span className="ms-1 text-sm font-medium text-muted-foreground">{unit}</span></p>
    </div>
  )
}

function Solar() {
  const { t } = useTranslation()
  const [bill, setBill] = useState(120)
  const [price, setPrice] = useState(0.15)
  const [sun, setSun] = useState(5.5)
  const [cost, setCost] = useState(900)
  const r = useMemo(() => {
    const monthlyKwh = price > 0 ? bill / price : 0
    const kw = monthlyKwh / 30 / (Math.max(sun, 0.1) * 0.8)
    const capex = kw * cost
    const yearKwh = kw * sun * 0.8 * 365
    const saving = yearKwh * price
    return { kw, capex, yearKwh, saving, payback: saving > 0 ? capex / saving : 0, co2: (yearKwh * 0.45) / 1000 }
  }, [bill, price, sun, cost])
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="grid gap-5 sm:grid-cols-2">
        <Num label={t('فاتورة الكهرباء الشهرية')} value={bill} set={setBill} />
        <Num label={t('سعر الكيلوواط ساعة')} value={price} set={setPrice} step={0.01} />
        <Num label={t('ساعات الشمس الفعلية يومياً')} value={sun} set={setSun} step={0.1} />
        <Num label={t('تكلفة الكيلوواط المركّب')} value={cost} set={setCost} step={50} />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <Result label={t('القدرة المقترحة')} value={fmt(r.kw, 1)} unit={t("kWp")} />
        <Result label={t('التكلفة التقديرية')} value={fmt(r.capex)} tone="text-azure" />
        <Result label={t('التوفير السنوي')} value={fmt(r.saving)} tone="text-neon" />
        <Result label={t('فترة الاسترداد')} value={fmt(r.payback, 1)} unit={t('سنة')} tone="text-ember" />
        <Result label={t('الإنتاج السنوي')} value={fmt(r.yearKwh)} unit={t("kWh")} tone="text-foreground" />
        <Result label={t('الكربون المتجنَّب سنوياً')} value={fmt(r.co2, 1)} unit={t('طن')} tone="text-foreground" />
      </div>
    </div>
  )
}

function Forecast() {
  const { t } = useTranslation()
  const [kw, setKw] = useState(100)
  const [sun, setSun] = useState(5.5)
  const [loss, setLoss] = useState(12)
  const [dust, setDust] = useState(4)
  const data = useMemo(() => {
    const eff = 0.8 * (1 - loss / 100) * (1 - dust / 100)
    return season.map((f, i) => {
      const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i]
      return kw * sun * f * eff * days
    })
  }, [kw, sun, loss, dust])
  const max = Math.max(...data, 1)
  const total = data.reduce((a, b) => a + b, 0)
  const best = data.indexOf(max)
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr]">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <Num label={t('قدرة المحطة (kW)')} value={kw} set={setKw} step={10} />
        <Num label={t('ساعات الشمس الذروية')} value={sun} set={setSun} step={0.1} />
        <Num label={t('خسارة الغيوم والطقس (%)')} value={loss} set={setLoss} />
        <Num label={t('خسارة الغبار والاتساخ (%)')} value={dust} set={setDust} />
      </div>
      <div>
        <div dir="ltr" className="flex h-56 items-end gap-1.5 border-b border-border sm:gap-2.5" role="img" aria-label={t('توقع الإنتاج الشهري')}>
          {data.map((v, i) => (
            <div key={i} className="group relative flex h-full flex-1 items-end">
              <div className={'w-full rounded-t-md transition-all duration-500 ' + (i === best ? 'bg-lime' : 'bg-azure/70 group-hover:bg-azure')} style={{ height: (v / max) * 100 + '%' }} />
              <span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[11px] text-foreground group-hover:block">{fmt(v / 1000, 1)} {t("MWh")}</span>
            </div>
          ))}
        </div>
        <div dir="ltr" className="mt-2 flex gap-1.5 sm:gap-2.5">
          {months.map((m, i) => <span key={i} className="flex-1 truncate text-center text-[10px] text-muted-foreground">{t(m)}</span>)}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-5">
          <Result label={t('الإنتاج المتوقع للسنة')} value={fmt(total / 1000, 1)} unit={t("MWh")} />
          <Result label={t('أفضل شهر')} value={t(months[best])} tone="text-neon" />
        </div>
        <p className="mt-4 text-xs leading-6 text-muted-foreground">{t('تقدير مبسّط. نماذجنا الفعلية تستخدم بيانات محطتك وتوقعات الطقس بالساعة.')}</p>
      </div>
    </div>
  )
}

function Battery() {
  const { t } = useTranslation()
  const [load, setLoad] = useState(18)
  const [days, setDays] = useState(1)
  const [dod, setDod] = useState(80)
  const [cost, setCost] = useState(350)
  const cap = (load * days) / (Math.max(dod, 10) / 100)
  const inverter = load / 8
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="grid gap-5 sm:grid-cols-2">
        <Num label={t('استهلاك الليل (kWh)')} value={load} set={setLoad} />
        <Num label={t('أيام الاستقلال المطلوبة')} value={days} set={setDays} step={0.5} min={0.5} />
        <Num label={t('عمق التفريغ المسموح (%)')} value={dod} set={setDod} min={10} />
        <Num label={t('تكلفة kWh من البطارية')} value={cost} set={setCost} step={10} />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <Result label={t('سعة البطارية المقترحة')} value={fmt(cap, 1)} unit={t("kWh")} />
        <Result label={t('قدرة العاكس التقريبية')} value={fmt(inverter, 1)} unit={t("kW")} tone="text-azure" />
        <Result label={t('التكلفة التقديرية للبطارية')} value={fmt(cap * cost)} tone="text-neon" />
      </div>
    </div>
  )
}

export default function EnergyCalculators() {
  const { t } = useTranslation()
  const [tab, setTab] = useState(0)
  const tabs: { icon: ReactNode; label: string; body: ReactNode }[] = [
    { icon: <Sun className="h-4 w-4" />, label: t('حاسبة الجدوى والعائد'), body: <Solar /> },
    { icon: <CloudSun className="h-4 w-4" />, label: t('توقّع الإنتاج الشهري'), body: <Forecast /> },
    { icon: <BatteryCharging className="h-4 w-4" />, label: t('حجم البطارية'), body: <Battery /> },
  ]
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((x, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold ring-1 transition-colors ' + (tab === i ? 'bg-primary text-primary-foreground ring-primary' : 'bg-secondary ring-border hover:text-primary')}
          >
            {x.icon}{x.label}
          </button>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-card p-6 md:p-10">{tabs[tab].body}</div>
    </div>
  )
}
