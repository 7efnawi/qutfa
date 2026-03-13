'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export interface Collection {
  id: string
  user_id: string
  name: string
  icon: string | null
  created_at: string
}

export async function createCollection(name: string, icon?: string) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('collections')
    .insert({
      user_id: user.id,
      name,
      icon: icon || 'folder',
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating collection:', error)
    throw new Error('Failed to create collection')
  }

  revalidatePath('/dashboard')
  return data as Collection
}

export async function getCollections() {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return []
  }

  const { data, error } = await supabase
    .from('collections')
    .select('*')
    .eq('user_id', user.id)
    .order('name', { ascending: true })

  if (error) {
    console.error('Error fetching collections:', error)
    return []
  }

  return data as Collection[]
}

export async function deleteCollection(id: string) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Authentication required.')
  }

  const { error } = await supabase
    .from('collections')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error deleting collection:', error)
    throw new Error('Failed to delete collection.')
  }

  revalidatePath('/dashboard')
}
