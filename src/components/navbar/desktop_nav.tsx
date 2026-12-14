'use client'

import type {MouseEvent} from 'react'

import {useEffect, useRef, useState} from 'react'
import {usePathname} from 'next/navigation'

import {
  NavigationMenu,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'

import {NavMenuItem} from './nav_menu_item'
import {BuildSection} from './nav_sections/build_section'
import {CommunitySection} from './nav_sections/community_section'
import {LearnSection} from './nav_sections/learn_section'
import {UseSection} from './nav_sections/use_section'

const MENU_BRIDGE_SELECTOR = '[data-menu-bridge]'

function isPointerOnMenuBridge() {
  return document.querySelector(`${MENU_BRIDGE_SELECTOR}:hover`) !== null
}

export function DesktopNav() {
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)
  const [menuState, setMenuState] = useState({pathname, value: ''})
  const activeMenu = menuState.pathname === pathname ? menuState.value : ''

  // When the pointer leaves the banner to anywhere but the menu, do the
  // close that onValueChange skipped while the pointer was on the banner.
  useEffect(() => {
    const bridge = document.querySelector(MENU_BRIDGE_SELECTOR)
    if (!bridge) return

    const onPointerLeave = (event: Event) => {
      const next = (event as PointerEvent).relatedTarget
      if (next instanceof Node && navRef.current?.contains(next)) return
      setMenuState({pathname, value: ''})
    }

    bridge.addEventListener('pointerleave', onPointerLeave)
    return () => bridge.removeEventListener('pointerleave', onPointerLeave)
  }, [pathname])

  const closeMenuOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuState({pathname, value: ''})
    }
  }

  return (
    <nav
      ref={navRef}
      className="ml-12 hidden items-center md:flex"
      onClick={closeMenuOnLinkClick}
    >
      <NavigationMenu
        delayDuration={0}
        value={activeMenu}
        onValueChange={(value) => {
          // On the homepage the DREAM banner sits between the triggers and
          // the open menu. Radix closes the menu 150ms after the pointer
          // leaves a trigger, which is often before the pointer has crossed
          // the banner. Keep the menu open while the pointer is on the banner.
          if (value === '' && isPointerOnMenuBridge()) return
          setMenuState({pathname, value})
        }}
      >
        <NavigationMenuList className="gap-4">
          {/* Use Verus */}
          <NavMenuItem title="Use & Wallet">
            <UseSection />
          </NavMenuItem>

          {/* Build with Verus */}
          <NavMenuItem title="Build">
            <BuildSection />
          </NavMenuItem>

          {/* Learn */}
          <NavMenuItem title="Learn">
            <LearnSection />
          </NavMenuItem>

          {/* Community */}
          <NavMenuItem title="Community">
            <CommunitySection />
          </NavMenuItem>

          {/* Media - Simple link */}
          <NavMenuItem title="Media" href="/media" />

          {/* Donate */}
          <NavMenuItem title="Donate" href="/donate" />
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  )
}
