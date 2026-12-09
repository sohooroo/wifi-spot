import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'library-list-favorites'

const getStoredFavorites = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)

        return raw ? JSON.parse(raw) : []
    } catch (error) {

        return []
    }
}

// 도서관은 고유번호(lbrry_seq_no)가 있어서 이름·좌표 대신 이걸로 비교
export const isSameSpot = (a, b) => (
    a?.lbrry_seq_no != null &&
    a?.lbrry_seq_no === b?.lbrry_seq_no
)

const useFavorites = () => {

    const [favorites, setFavorites] = useState(getStoredFavorites)

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(favorites)
        )
    }, [favorites])

    const add = useCallback((spot) => {

        setFavorites((prev) => {
            if (prev.some((f) => isSameSpot(f, spot))) return prev
            return [...prev, spot]
        })

    }, [])

    const remove = useCallback((spot) => {
        setFavorites((prev) => {
            return prev.filter((f) => !isSameSpot(f, spot))
        })
    }, [])

    const toggle = useCallback((spot) => {
        setFavorites((prev) => {
            const exists = prev.some((f) => isSameSpot(f, spot))

            if (exists) {
                return prev.filter((f) => !isSameSpot(f, spot))
            }
            return [...prev, spot]
        })
    }, [])

    const isFavorite = useCallback((spot) => {
        return favorites.some((f) => isSameSpot(f, spot))
    }, [favorites])


    return { favorites, add, remove, toggle, isFavorite }
}

export default useFavorites
