'use server'

import { createClient } from '@/utils/supabase/server'
import { analyzeSnippet } from '@/lib/gemini'
import { revalidatePath } from 'next/cache'

export async function createSnippet(code: string) {
  const supabase = await createClient()

  // 1. Get current user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('You must be logged in to create a snippet.')
  }

  // 2. Analyze code with AI
  let title = 'Untitled Snippet'
  let description = 'A code snippet.'
  let language = 'plaintext'
  let tags: string[] = []

  try {
    const analysis = await analyzeSnippet(code)
    if (analysis) {
      title = analysis.title
      description = analysis.description
      language = analysis.language
      tags = analysis.tags
    }
  } catch (err) {
    console.error('Failed to parse AI analysis or call failed:', err)
    // Fallback values are kept
  }

  // 3. Insert into Supabase
  const { data, error } = await supabase
    .from('snippets')
    .insert({
      user_id: user.id,
      code,
      title,
      explanation: description, // Mapping description from AI to explanation in DB
      language,
      tags,
    })
    .select()
    .single()

  if (error) {
    console.error('Supabase insert error:', error)
    throw new Error('Failed to save snippet to the database.')
  }

  // 4. Revalidate and return
  revalidatePath('/dashboard')
  return { success: true, data }
}

export async function getSnippets() {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return []
  }

  const { data, error } = await supabase
    .from('snippets')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching snippets:', error)
    return []
  }

  return data
}

export async function deleteSnippet(id: string) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Authentication required to delete a snippet.')
  }

  const { error } = await supabase
    .from('snippets')
    .delete()
    .eq('id', id)
    // Extra security check: ensure the snippet belongs to the current user
    .eq('user_id', user.id)

  if (error) {
    console.error('Error deleting snippet:', error)
    throw new Error('Failed to delete snippet.')
  }

  revalidatePath('/dashboard')
  return { success: true }
}

export async function updateSnippetCollection(snippetId: string, collectionId: string | null) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Authentication required.')
  }

  const { error } = await supabase
    .from('snippets')
    .update({ collection_id: collectionId })
    .eq('id', snippetId)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error updating snippet collection:', error)
    throw new Error('Failed to update snippet collection.')
  }

  revalidatePath('/dashboard')
  return { success: true }
}

export async function toggleSnippetPublicStatus(id: string, currentStatus: boolean) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Authentication required.')
  }

  const newStatus = !currentStatus
  const updateData: any = { is_public: newStatus }
  
  if (newStatus) {
    const { data: existing } = await supabase
      .from('snippets')
      .select('share_id')
      .eq('id', id)
      .single()
      
    if (!existing?.share_id) {
      updateData.share_id = crypto.randomUUID()
    }
  }

  const { data, error } = await supabase
    .from('snippets')
    .update(updateData)
    .eq('id', id)
    .eq('user_id', user.id)
    .select('share_id')
    .single()

  if (error) {
    console.error('Error toggling snippet status:', error)
    throw new Error('Failed to update snippet status.')
  }

  revalidatePath('/dashboard')
  return data.share_id
}

export async function getPublicSnippet(share_id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('snippets')
    .select('*')
    .eq('share_id', share_id)
    .eq('is_public', true)
    .single()

  if (error || !data) {
    return null
  }

  return data
}

export async function toggleFavoriteStatus(id: string, currentStatus: boolean) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('You must be logged in to update snippet favorites.')
  }

  const { error } = await supabase
    .from('snippets')
    .update({ is_favorite: !currentStatus })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Error toggling snippet favorite status:', error)
    throw new Error('Failed to update snippet favorite status.')
  }

  revalidatePath('/dashboard')
}
