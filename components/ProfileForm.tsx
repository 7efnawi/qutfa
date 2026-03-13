'use client'

import { useState, useTransition, useRef } from 'react'
import { updateProfile } from '@/app/actions/profile'
import { Loader2, Upload, User, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import clsx from 'clsx'
import Cropper from 'react-easy-crop'

const getCroppedImg = (imageSrc: string, pixelCrop: { x: number, y: number, width: number, height: number }): Promise<File> => {
  return new Promise((resolve, reject) => {
    const image = new window.Image()
    image.src = imageSrc
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = pixelCrop.width
      canvas.height = pixelCrop.height
      const ctx = canvas.getContext('2d')
      if (!ctx) return reject('No ctx')

      ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
      )

      canvas.toBlob((blob) => {
        if (!blob) return reject('Canvas is empty')
        const file = new File([blob], 'cropped.jpg', { type: 'image/jpeg' })
        resolve(file)
      }, 'image/jpeg')
    }
    image.onerror = (err) => reject(err)
  })
}

interface ProfileFormProps {
  initialData: {
    full_name?: string
    avatar_url?: string
  }
}

export function ProfileForm({ initialData }: ProfileFormProps) {
  const [isPending, startTransition] = useTransition()
  const [fullName, setFullName] = useState(initialData.full_name || '')
  const [avatarPreview, setAvatarPreview] = useState<string | null>(initialData.avatar_url || null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<{ x: number, y: number, width: number, height: number } | null>(null)
  const [croppedFile, setCroppedFile] = useState<File | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.addEventListener('load', () => setImageSrc(reader.result?.toString() || null))
      reader.readAsDataURL(file)
      setMessage(null)
    }
  }

  const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }

  const handleSaveCrop = async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) return
      const file = await getCroppedImg(imageSrc, croppedAreaPixels)
      setCroppedFile(file)
      setAvatarPreview(URL.createObjectURL(file))
      setImageSrc(null)
    } catch (e) {
      console.error(e)
    }
  }

  const handleTriggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)

    startTransition(async () => {
      try {
        const formData = new FormData()
        if (fullName.trim()) formData.set('full_name', fullName.trim())
        if (croppedFile) {
          formData.set('avatar', croppedFile)
        } else if (selectedFile) {
          formData.set('avatar', selectedFile)
        }

        await updateProfile(formData)
        setMessage({ type: 'success', text: 'Profile updated successfully.' })
      } catch (err) {
        console.error('Failed to update profile:', err)
        setMessage({ type: 'error', text: 'Failed to update profile.' })
      }
    })
  }

  return (
    <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 relative overflow-hidden shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] text-white w-full max-w-2xl mt-6">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none rounded-3xl" />

      {imageSrc && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xl flex flex-col items-center justify-center p-4">
          <div className="relative w-full max-w-md h-96 bg-black rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onCropComplete={onCropComplete}
              onZoomChange={setZoom}
            />
          </div>
          <button
            type="button"
            onClick={handleSaveCrop}
            className="mt-6 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all"
          >
            Save Crop
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
        {/* Avatar Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-full bg-black/40 border border-white/10 overflow-hidden shadow-inner flex items-center justify-center relative">
              {avatarPreview ? (
                <Image 
                  src={avatarPreview} 
                  alt="Avatar preview" 
                  fill 
                  className="object-cover"
                />
              ) : (
                <User className="w-10 h-10 text-white/50" />
              )}
            </div>
            
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange}
            />
          </div>

          <div className="flex flex-col items-center sm:items-start gap-2">
            <h3 className="text-lg font-medium glass-text">Profile Picture</h3>
            <p className="text-sm text-white/50 mb-2">Recommended size: 500x500px</p>
            <button
              type="button"
              onClick={handleTriggerFileInput}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white transition-all text-sm font-medium flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <Upload className="w-4 h-4" />
              Change Avatar
            </button>
          </div>
        </div>

        {/* Name Section */}
        <div className="space-y-3">
          <label htmlFor="full_name" className="block text-sm font-medium text-white/80 ml-1">
            Full Name
          </label>
          <div className="relative group/input">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-white/20 to-transparent rounded-xl opacity-0 group-focus-within/input:opacity-100 transition-opacity duration-500 blur-md" />
            <input
              id="full_name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="relative w-full pl-4 pr-4 py-3 bg-white/5 focus:bg-white/10 text-white placeholder-white/40 border border-white/10 focus:border-white/30 rounded-xl outline-none transition-colors backdrop-blur-2xl shadow-inner sm:text-sm"
            />
          </div>
        </div>

        {/* Feedback Message */}
        {message && (
          <div className={clsx(
            "p-4 rounded-xl text-sm border backdrop-blur-md flex items-center gap-2",
            message.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"
          )}>
            {message.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
            {message.text}
          </div>
        )}

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isPending}
          className="w-full flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.05)] text-sm font-bold text-white bg-white/10 hover:bg-white/20 backdrop-blur-3xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/50 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-widest mt-4"
        >
          {isPending ? (
            <>
              <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
              Saving Changes...
            </>
          ) : (
            'Save Changes'
          )}
        </motion.button>
      </form>
    </div>
  )
}
