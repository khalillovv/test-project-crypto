import React from 'react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { FaBitcoin } from 'react-icons/fa'
import { SiSolana } from 'react-icons/si'

interface Props {
	className?: string
	symbol: string
}

export const Preloader: React.FC<Props> = ({ className, symbol }) => {
	return (
		<div
			className={cn(
				'absolute inset-0 flex items-center justify-center z-50',
				className
			)}
		>
			<motion.div
				initial={{ scale: 0.6, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{
					duration: 1.2,
					ease: 'easeInOut',
					repeatType: 'reverse',
				}}
				className='flex flex-col items-center gap-4 bg-white/6 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-2xl'
			>
				<motion.div
					animate={{ y: [0, -10, 0] }}
					transition={{ duration: 0.9, repeat: Infinity }}
					className='text-6xl'
				>
					{symbol === 'BTC' ? (
						<FaBitcoin aria-hidden='true' className='fill-yellow-400' />
					) : (
						<SiSolana aria-hidden='true' className='fill-purple-400' />
					)}
				</motion.div>

				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.2 }}
					className='text-center'
				>
					<h2 className='text-xl font-semibold'>Loading Data</h2>
					<p className='text-sm text-slate-300'>
						Please wait while we load the course {symbol}
					</p>
				</motion.div>

				<motion.div
					className='w-40 h-2 bg-white/10 rounded-full overflow-hidden mt-3'
					initial={{ width: 0 }}
					animate={{ width: '100%' }}
					transition={{ duration: 1.4, ease: 'easeInOut' }}
				>
					<motion.div
						className='h-full bg-linear-to-r from-yellow-400 via-orange-400 to-pink-500'
						animate={{ x: ['-100%', '0%', '100%'] }}
						transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
					/>
				</motion.div>
			</motion.div>
		</div>
	)
}
