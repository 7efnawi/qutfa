'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()

  // 1. Get current user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('You must be logged in to update your profile.')
  }

  // 2. Extract data
  const full_name = formData.get('full_name') as string | null
  const avatar = formData.get('avatar') as File | null

  let avatar_url: string | undefined

  // 3. Upload avatar if provided
  if (avatar && avatar.size > 0) {
    const fileExt = avatar.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
    const filePath = `${user.id}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, avatar, { upsert: true })

    if (uploadError) {
      console.error('Error uploading avatar:', uploadError)
      throw new Error('Failed to upload avatar.')
    }

    const { data: publicUrlData } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath)

    if (publicUrlData) {
      avatar_url = publicUrlData.publicUrl
    }
  }

  // 4. Update profiles table
  const updates: any = { id: user.id }
  if (full_name !== null) updates.full_name = full_name
  if (avatar_url) updates.avatar_url = avatar_url

  const { error: updateError } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user.id)

  if (updateError) {
    console.error('Error updating profile:', updateError)
    throw new Error('Failed to update profile.')
  }

  // 5. Revalidate
  revalidatePath('/', 'layout')
  return { success: true }
}
