import React, { useCallback, useEffect, useRef } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { isSameSpot } from '../hooks/useFavorites'

export const getDirectionUrl=(spot)=>
    `https://map.kakao.com/link/to/${encodeURIComponent(spot.lbrry_name)},${spot.xcnts},${spot.ydnts}`


// 공공데이터 문자열을 HTML에 넣기 전에 이스케이프
const escapeHtml = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    }[c]))

// library.json은 xcnts = 위도, ydnts = 경도 (문자열)
const getLatLng = (spot) => {
    const lat = Number(spot?.xcnts)
    const lng = Number(spot?.ydnts)

    if (!lat || !lng) return null
    return { lat, lng }
}

const makeInfoHtml = (spot, fav) => `
    <div class="p-3 w-[250px]">
        <div class="font-semibold text-sm">
            ${fav ? '⭐' : '☆'}
            ${escapeHtml(spot.lbrry_name)}
        </div>
        <div class="text-xs text-slate-500 mt-1">${escapeHtml(spot.adres || '-')}</div>
        <div class="text-xs text-slate-500">${escapeHtml(spot.tel_no || '-')}</div>
        <div class="text-xs text-slate-500">휴관 ${escapeHtml(spot.fdrm_close_date || '-')}</div>
        <a href=${getDirectionUrl(spot)} target="_blank" rel="noreferror"  class="mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900">
        길찾기
        </a>
    </div>
`

const MapView = ({ selectedSpot, spots = [] }) => {

    const { isFavorite } = useFavoritesContext()
    const mapRef = useRef(null)
    const mapInstanceRef = useRef(null)
    const markersRef = useRef([])
    const infoRef = useRef(null)
    const isFavoriteRef = useRef(isFavorite)   // 항상 최신 isFavorite
    const openedSpotRef = useRef(null)         // 지금 정보창이 열린 도서관
    const { ready, error } = useKakaoLoader()

    // ref를 최신 함수로 유지
    useEffect(() => {
        isFavoriteRef.current = isFavorite
    }, [isFavorite])

    // 정보창 열기 공통 함수
    const openInfo = useCallback((spot, marker) => {
        const map = mapInstanceRef.current
        if (!map || !infoRef.current) return
        openedSpotRef.current = spot
        infoRef.current.setContent(makeInfoHtml(spot, isFavoriteRef.current(spot)))
        infoRef.current.open(map, marker)
    }, [])

    // 즐겨찾기가 바뀌면 열려 있는 정보창의 하트를 다시 그림
    useEffect(() => {
        const info = infoRef.current
        const spot = openedSpotRef.current
        if (!info || !spot || !info.getMap()) return   // 닫혀 있으면 무시
        info.setContent(makeInfoHtml(spot, isFavorite(spot)))
    }, [isFavorite])

    // 지도 생성
    useEffect(() => {
        if (!ready || !mapRef.current || mapInstanceRef.current) return

        const { kakao } = window

        mapInstanceRef.current = new kakao.maps.Map(mapRef.current, {
            center: new kakao.maps.LatLng(37.5665, 126.978),
            level: 5
        })

        infoRef.current = new kakao.maps.InfoWindow({
            zIndex: 10,
            removable: true
        })

    }, [ready])

    // 마커 생성 (선택 도서관 effect보다 먼저 실행되어야 마커를 찾을 수 있음)
    useEffect(() => {
        if (!ready || !mapInstanceRef.current) return

        const map = mapInstanceRef.current

        markersRef.current.forEach((m) => m.setMap(null))
        markersRef.current = []

        spots.forEach((spot) => {
            const coords = getLatLng(spot)
            if (!coords) return

            const position = new window.kakao.maps.LatLng(coords.lat, coords.lng)
            const marker = new window.kakao.maps.Marker({ position, map })

            marker.spot = spot
            markersRef.current.push(marker)
            window.kakao.maps.event.addListener(marker, 'click', () => {
                openInfo(spot, marker)
            })
        })
    }, [ready, spots, openInfo])

    // 선택한 도서관으로 이동 + 정보창 열기
    useEffect(() => {
        if (!ready || !selectedSpot || !window.kakao?.maps || !mapInstanceRef.current) return

        const coords = getLatLng(selectedSpot)
        if (!coords) return

        const map = mapInstanceRef.current

        map.setCenter(new window.kakao.maps.LatLng(coords.lat, coords.lng))
        map.setLevel(3)

        const marker = markersRef.current.find(
            (m) => isSameSpot(m.spot, selectedSpot)
        )

        if (marker) openInfo(selectedSpot, marker)

    }, [ready, selectedSpot, openInfo])

    return (
        <div className='relative h-full w-full'>
            <div ref={mapRef} className='h-full w-full' />
            {!ready && (
                <div className='absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 p-6 text-center'>
                    <div className='text-sm font-semibold text-slate-700'>
                        {error ? '지도를 불러오지 못했어요' : '지도를 불러오는 중....'}
                    </div>
                    {error && (
                        <p className='max-w-xs text-xs leading-relaxed text-slate-500'>
                            {error.message} <br />
                            .env 키 이름과 카카오 개발자 콘솔 도메인 localhost:5173
                            카카오 맵 사용설정을 확인해 보세요
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}

export default MapView
