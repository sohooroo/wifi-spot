import React, { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import MapView, { getDirectionUrl } from '../components/MapView'
import rawData from '../assets/library.json'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { isSameSpot } from '../hooks/useFavorites'

const libraryData = rawData.DATA

const MapPage = () => {

    const [q, setQ] = useState('')
    const [selectedSpot, setSelectedSpot] = useState(null)
    const { state } = useLocation()

    const { toggle, isFavorite } = useFavoritesContext()

    // 즐겨찾기 페이지에서 "지도에서 보기"로 넘어온 도서관 선택
    useEffect(() => {
        if (state?.selectedSpot) {
            setSelectedSpot(state.selectedSpot)
        }
    }, [state?.selectedSpot])

    const filtered = useMemo(() => {
        const keyword = q.trim()

        if (!keyword) return libraryData.slice(0, 50)

        return libraryData
            .filter((x) =>
                (x.lbrry_name + " " + x.adres)
                    .toLowerCase()
                    .includes(keyword.toLowerCase())
            )

    }, [q])

    // 선택한 도서관이 목록에 없어도 마커는 보이게
    const spotsToShow = useMemo(() => {
        if (!selectedSpot) return filtered

        if (filtered.some((f) => isSameSpot(f, selectedSpot))) {
            return filtered
        }
        return [selectedSpot, ...filtered]
    }, [filtered, selectedSpot])

    return (
        <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
            <section className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
                <div className='border-b border-slate-100 px-5 py-3'>
                    <h1 className='text-base font-bold'>Map</h1>
                    <p className='text-xs text-slate-500'>마커나 목록을 누르면 위치를 보여줘요</p>
                </div>
                <div className='grid h-[45vh] lg:h-auto lg:flex-1'>
                    <MapView selectedSpot={selectedSpot} spots={spotsToShow} />
                </div>
            </section>
            <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
                <div className='px-5 pt-4'>
                    <h2 className='text-base font-bold'>Library list</h2>
                    <p className='mt-1 text-xs text-slate-500'>
                        전체 {libraryData.length.toLocaleString()}건 중
                        <b className='text-blue-600'>
                            {filtered.length}
                        </b>
                        건 표시
                    </p>
                </div>
                <div className='flex gap-2 border-b border-slate-100 px-5 py-3'>
                    <input type="text"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder='장소나 이름을 검색하세요' className='min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10' />
                    <button className='shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700' onClick={() => setQ('')}>지우기</button>
                </div>
                <ul className='max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none'>
                    {filtered.map((item) => (
                        <li
                            key={item.lbrry_seq_no}
                            onClick={() => setSelectedSpot(item)}
                            className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-3 transition ${isSameSpot(selectedSpot, item)
                                ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-500/20'
                                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                                }`}>
                            <div className='min-w-0'>
                                <div className='truncate text-sm font-semibold'>
                                    {item.lbrry_name}
                                </div>
                                <div className='mt-0.5 truncate text-xs text-slate-500'>
                                    {item.adres}
                                </div>
                                <div className='mt-2 flex flex-wrap items-center gap-1.5 text-[11px]'>
                                    {item.tel_no && (
                                        <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>{item.tel_no}</span>
                                    )}
                                    {item.fdrm_close_date && (
                                        <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>{item.fdrm_close_date}</span>
                                    )}
                                </div>
                                <a href={getDirectionUrl(item)} target="_blank" rel="noreferror"  class="mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900">
                                길찾기
                                </a>
                            </div>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); toggle(item) }}
                                className={`flex h-8 w-8 shrink-0 cursor-pointer select-none items-center justify-center rounded-full text-lg transition hover:bg-yellow-50 ${isFavorite(item) ? 'text-yellow-500' : 'text-slate-300 hover:text-yellow-400'
                                    }`}
                                aria-label={isFavorite(item) ? '즐겨찾기 해제' : '즐겨찾기 추가'}
                            >
                                {isFavorite(item) ? '⭐' : '☆'}
                            </button>
                            
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    )
}

export default MapPage
