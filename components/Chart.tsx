import React from 'react'
import { cn } from '@/lib/utils'
import {
	Area,
	AreaChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts'

interface Props {
	className?: string
	symbol: string
	data: { time: string; price: number }[]
}

export const Chart: React.FC<Props> = ({ className, symbol, data }) => {
	return (
		<div className={cn('h-72 md:h-96', className)}>
			<ResponsiveContainer width='100%' height='100%'>
				<AreaChart
					data={data}
					margin={{ top: 10, right: 20, left: 20, bottom: 0 }}
				>
					<defs>
						<linearGradient id='grad' x1='0' y1='0' x2='0' y2='1'>
							<stop
								offset='0%'
								stopColor={symbol === 'BTC' ? '#f6b93b' : '#B582E5'}
								stopOpacity={0.9}
							/>
							<stop
								offset='100%'
								stopColor={symbol === 'BTC' ? '#f6b93b' : '#B582E5'}
								stopOpacity={0.12}
							/>
						</linearGradient>
					</defs>

					<XAxis dataKey='time' stroke='#94a3b8' dy={10} />
					<YAxis
						stroke='#94a3b8'
						domain={[
							(dataMin: number) => dataMin * 0.99,
							(dataMax: number) => dataMax * 1.01,
						]}
						width={60}
						tickFormatter={value => `$${value.toLocaleString()}`}
					/>

					<Tooltip
						formatter={(value: number | string) =>
							'$' + new Intl.NumberFormat('en-US').format(Number(value))
						}
					/>

					<Area
						type='monotone'
						dataKey='price'
						stroke={symbol === 'BTC' ? '#f6b93b' : '#B582E5'}
						fillOpacity={1}
						fill='url(#grad)'
						strokeWidth={2}
						dot={{ r: 2 }}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	)
}
