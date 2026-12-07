import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useI18n } from '../../contexts/locale'
import {
  formatUahAmount,
  formatUsdAmount,
} from '../../utils/productFormatters.ts'
import type { OrderSummary } from '../../workers/orderSummaries.ts'

const currencies = ['USD', 'UAH']

const formatTotal = (currency: string, total: number) =>
  currency === 'USD' ? formatUsdAmount(total) : formatUahAmount(total)

const OrderTotalsChart = ({ summaries }: { summaries: OrderSummary[] }) => {
  const { t } = useI18n()
  const [currency, setCurrency] = useState('USD')
  const rows = summaries.map((summary) => ({
    id: summary.id,
    title: summary.title,
    total: currency === 'USD' ? summary.usd : summary.uah,
  }))

  if (rows.length === 0) return null

  return (
    <figure className="inventory__chart">
      <figcaption className="inventory__chart-header">
        <span className="inventory__chart-title">{t('orders.chart')}</span>
        <div className="inventory__chart-switch" role="group" aria-label={t('orders.chart')}>
          {currencies.map((item) => (
            <button
              className={`inventory__chart-currency${
                currency === item ? ' inventory__chart-currency--active' : ''
              }`}
              type="button"
              aria-pressed={currency === item}
              onClick={() => setCurrency(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
      </figcaption>
      <div className="inventory__chart-plot">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#edf1ef" />
            <XAxis dataKey="title" tick={{ fill: '#35444a', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: '#8b969c', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={72}
              tickFormatter={(value) => formatTotal(currency, value)}
            />
            <Tooltip formatter={(value) => formatTotal(currency, Number(value ?? 0))} />
            <Bar dataKey="total" name={currency} fill="#79bd36" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}

export default OrderTotalsChart
