'use client'
import { useEffect, useState } from 'react'
import { FaBitcoin } from 'react-icons/fa'
import { SiSolana } from 'react-icons/si'
import { mockBTC, mockSOL } from '@/constants/crypto-constants'
import { Preloader } from '@/components/preloader'
import { AnimatePresence } from 'framer-motion'
import { Chart } from '@/components/Chart'

export default function CryptoPage() {
	const [loading, setLoading] = useState(true)
	const [symbol, setSymbol] = useState<'BTC' | 'SOL'>('BTC')

	useEffect(() => {
		const t = setTimeout(() => setLoading(false), 2400)
		return () => clearTimeout(t)
	}, [])

	const data = symbol === 'BTC' ? mockBTC : mockSOL
	const prices = data.map(d => d.price)
	const minPrice = Math.min(...prices)
	const maxPrice = Math.max(...prices)

	return (
		<main className='min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-700 text-slate-100 flex items-center justify-center p-6'>
			<AnimatePresence>
				{loading && <Preloader symbol={symbol} key='preloader' />}
			</AnimatePresence>

			{!loading && (
				<div className='relative w-full max-w-4xl bg-white/5 rounded-3xl p-6 md:p-10 border border-white/6 shadow-2xl'>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='p-2 rounded-lg bg-white/6'>
								{symbol === 'BTC' ? (
									<FaBitcoin className='text-2xl fill-yellow-400' />
								) : (
									<SiSolana className='text-2xl fill-purple-400' />
								)}
							</div>
							<div>
								<h1 className='text-2xl font-semibold'>{symbol}</h1>
							</div>
						</div>

						<div className='flex items-center gap-3'>
							<button
								onClick={() => setSymbol('BTC')}
								className={`px-3 py-1 rounded-lg text-sm font-medium cursor-pointer ${
									symbol === 'BTC'
										? 'bg-yellow-400 text-slate-900'
										: 'bg-white/6'
								} `}
							>
								BTC
							</button>
							<button
								onClick={() => setSymbol('SOL')}
								className={`px-3 py-1 rounded-lg text-sm font-medium cursor-pointer ${
									symbol === 'SOL'
										? 'bg-purple-400 text-slate-900'
										: 'bg-white/6'
								}`}
							>
								SOL
							</button>
						</div>
					</div>

					<div className='flex justify-between mb-4 text-sm text-slate-300'>
						<div>Low: ${minPrice.toLocaleString()}</div>
						<div>High: ${maxPrice.toLocaleString()}</div>
					</div>

					<Chart symbol={symbol} data={data} />

					<footer className='mt-6 flex items-center justify-between text-sm text-slate-300'>
						<div>
							Update:{' '}
							{new Date().toLocaleString('ru-RU', {
								hour: '2-digit',
								minute: '2-digit',
								second: '2-digit',
								day: '2-digit',
								month: '2-digit',
								year: 'numeric',
							})}
						</div>

						<div>Source: Mock-data</div>
					</footer>
				</div>
			)}
		</main>
	)
}
