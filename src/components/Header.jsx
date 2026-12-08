import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {

    const linkBase =
        "flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition lg:flex-none lg:py-3 lg:px-3";
    const linkActive = "bg-blue-50 text-blue-600";
    const linkIdle = "text-slate-400 hover:bg-slate-100 hover:text-slate-700";

    return (
        <header className='fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:border-r lg:border-t-0'>
            <div className='flex h-full items-center px-2 lg:flex-col lg:items-stretch lg:px-3 lg:py-5'>
                <NavLink to="/map" className='mb-8 hidden flex-col items-center gap-1 lg:flex'>
                    <div className='flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm'>
                        <svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="512" height="512"><path d="m16.912,6.548c-.691-.52-1.563-.679-2.396-.439l-1.316.381c-.456.132-.863.367-1.2.674-.337-.307-.744-.542-1.2-.674l-1.316-.381c-.833-.239-1.704-.081-2.396.439-.691.52-1.088,1.313-1.088,2.179v7.594l6,1.72,6-1.72v-7.594c0-.865-.396-1.659-1.088-2.179Zm-5.912,9.125l-3-.86v-6.086c0-.23.105-.442.29-.58.184-.139.414-.182.637-.117l1.316.381c.445.129.757.543.757,1.006v6.256Zm5-.86l-3,.86v-6.256c0-.463.312-.877.757-1.006l1.316-.381c.221-.064.453-.021.637.117.185.138.29.35.29.58v6.086ZM12,0C5.383,0,0,5.383,0,12s5.383,12,12,12,12-5.383,12-12S18.617,0,12,0Zm0,22c-5.514,0-10-4.486-10-10S6.486,2,12,2s10,4.486,10,10-4.486,10-10,10Z"/></svg>
                    </div>
                    <div className='text-xs font-bold tracking-tight'>Library</div>
                </NavLink>
                <nav className='flex w-full pag-1 lg:flex-col lg:gap-2'>
                    <NavLink to="/map"
                    className={({isActive})=>
                    `${linkBase} ${isActive? linkActive : linkIdle}`
                    }
                    >
                        <span className='text-xl leading-none'>📍</span>
                        Map
                    </NavLink>
                    <NavLink to="/favorites"
                    className={({isActive})=>
                    `${linkBase} ${isActive? linkActive : linkIdle}`
                    }
                    >
                        <span className='text-xl leading-none'>🩷</span>
                        Favorites
                    </NavLink>
                    <NavLink to="/about"
                    className={({isActive})=>
                    `${linkBase} ${isActive? linkActive : linkIdle}`
                    }
                    >
                        <span className='text-xl leading-none'>💭</span>
                        About
                    </NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Header