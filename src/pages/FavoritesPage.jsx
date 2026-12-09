import React from 'react'
import { Link } from 'react-router-dom'
import { useFavoritesContext } from '../contexts/FavoritesContext'

const FavoritesPage = () => {
    const { favorites, remove } = useFavoritesContext()

    return (
        <div className='mx-auto max-w-3xl'>
            {/* 제목 */}
            <h1 className='text-xl font-bold text-slate-900'>Favorites</h1>
            <p className='mt-1 text-sm text-slate-500'>
                총 {favorites.length}개의 즐겨찾기
            </p>

            {/* 비어 있을 때 */}
            {favorites.length === 0 && (
                <div className='mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center'>
                    <p className='text-sm font-semibold text-slate-700'>
                        아직 즐겨찾기한 도서관이 없어요
                    </p>
                    <p className='mt-1 text-xs text-slate-500'>
                        지도에서 ♡를 눌러 자주 가는 도서관을 저장해 보세요
                    </p>
                    <Link
                        to='/map'
                        className='mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700'
                    >
                        지도로 가기
                    </Link>
                </div>
            )}

            {/* 카드 목록: 모바일 1열, sm 이상 2열 */}
            <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
                {favorites.map((f) => (
                    <li
                        key={f.lbrry_seq_no}
                        className='flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'
                    >
                        {/* 위쪽: 이름·주소·전화·휴관일 + 하트 */}
                        <div className='flex items-start justify-between gap-2'>
                            <div className='min-w-0'>
                                <div className='truncate text-sm font-bold text-slate-900'>
                                    {f.lbrry_name}
                                </div>
                                <p className='mt-1 truncate text-xs text-slate-500'>
                                    {f.adres}
                                </p>
                                {f.tel_no && (
                                    <p className='mt-1 text-xs text-slate-400'>
                                        {f.tel_no}
                                    </p>
                                )}
                                {f.fdrm_close_date && (
                                    <p className='mt-1 truncate text-xs text-slate-400'>
                                        휴관 {f.fdrm_close_date}
                                    </p>
                                )}
                            </div>

                            <button
                                type='button'
                                onClick={() => remove(f)}
                                aria-label='즐겨찾기 해제'
                                className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg transition hover:bg-rose-50'
                            >
                                ❤️
                            </button>
                        </div>

                        {/* 아래쪽: 지도에서 보기 */}
                        <Link
                            to='/map'
                            state={{ selectedSpot: f }}
                            className='mt-4 block rounded-lg bg-slate-100 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-200'
                        >
                            지도에서 보기 →
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default FavoritesPage
