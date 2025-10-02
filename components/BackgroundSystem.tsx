'use client'

import Image from 'next/image'
import { DESIGN_SYSTEM } from '../lib/design-system'

interface BackgroundSystemProps {
  variant?: 'hero' | 'primary' | 'secondary' | 'accent' | 'dark'
  overlay?: 'none' | 'light' | 'medium' | 'heavy' | 'gradient'
  children: React.ReactNode
  className?: string
}

export default function BackgroundSystem({ 
  variant = 'primary', 
  overlay = 'light', 
  children, 
  className = '' 
}: BackgroundSystemProps) {
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'hero':
        return {
          background: 'var(--gradient-primary)',
          textureOpacity: 'opacity-40',
          additionalLayers: (
            <>
              {/* Hero - Sophisticated depth with breathing room */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/12 via-transparent to-orange-500/8" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/60 to-background/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/6 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-bl from-amber-800/8 via-transparent to-orange-500/6" />
            </>
          )
        }
      case 'primary':
        return {
          background: 'var(--gradient-secondary)',
          textureOpacity: 'opacity-20',
          additionalLayers: (
            <>
              {/* Primary - Elegant content breathing space */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/8 via-transparent to-orange-500/6" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/90 to-background/95" />
              <div className="absolute inset-0 bg-gradient-to-r from-amber-800/4 via-transparent to-orange-500/4" />
            </>
          )
        }
      case 'secondary':
        return {
          background: 'var(--gradient-tertiary)',
          textureOpacity: 'opacity-25',
          additionalLayers: (
            <>
              {/* Secondary - Warm, sophisticated content space */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-800/12 via-transparent to-amber-800/8" />
              <div className="absolute inset-0 bg-gradient-to-b from-background/88 via-background/82 to-background/88" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/4 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-bl from-orange-500/6 via-transparent to-amber-800/8" />
            </>
          )
        }
      case 'accent':
        return {
          background: 'var(--gradient-primary)',
          textureOpacity: 'opacity-30',
          additionalLayers: (
            <>
              {/* Accent - Dynamic, engaging content space */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-orange-500/6 to-red-500/8" />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-orange-500/10 to-orange-500/8" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-background/55 to-background/75" />
              <div className="absolute inset-0 bg-gradient-to-bl from-orange-500/8 via-transparent to-red-500/6" />
            </>
          )
        }
      case 'dark':
        return {
          background: 'linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 25%, #1A1A1A 50%, #2A2A2A 75%, #1A1A1A 100%)',
          textureOpacity: 'opacity-50',
          additionalLayers: (
            <>
              {/* Dark - Premium, sophisticated content space */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/90 to-foreground/95" />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/15 via-transparent to-orange-500/12" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/8 to-transparent" />
            </>
          )
        }
      default:
        return {
          background: 'var(--gradient-secondary)',
          textureOpacity: 'opacity-20',
          additionalLayers: (
            <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
          )
        }
    }
  }

  const getOverlayStyles = () => {
    switch (overlay) {
      case 'none':
        return null
      case 'light':
        return <div className="absolute inset-0 bg-background/20" />
      case 'medium':
        return <div className="absolute inset-0 bg-background/40" />
      case 'heavy':
        return <div className="absolute inset-0 bg-background/70" />
      case 'gradient':
        return <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/30" />
      default:
        return null
    }
  }

  const variantStyles = getVariantStyles()

  return (
    <div 
      className={`relative ${className}`}
      style={{ background: variantStyles.background }}
    >
      {/* Base Texture Layer - Your Personal Branding */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/luxury-geometric-background.png"
          alt=""
          fill
          className={`object-cover ${variantStyles.textureOpacity}`}
          sizes="100vw"
          priority={variant === 'hero'}
        />
      </div>

      {/* Variant-specific Additional Layers */}
      {variantStyles.additionalLayers}

      {/* Overlay Layer */}
      {getOverlayStyles()}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}