'use server'

import { createClient } from '@/utils/supabase/server'

export async function exportUserData() {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Unauthorized: You must be logged in to export your data.')
  }

  const [snippetsResponse, collectionsResponse] = await Promise.all([
    supabase.from('snippets').select('*').eq('user_id', user.id),
    supabase.from('collections').select('*').eq('user_id', user.id)
  ])

  if (snippetsResponse.error) {
    console.error('Error fetching snippets for export:', snippetsResponse.error)
    throw new Error('Failed to retrieve snippets.')
  }

  if (collectionsResponse.error) {
    console.error('Error fetching collections for export:', collectionsResponse.error)
    throw new Error('Failed to retrieve collections.')
  }

  return {
    snippets: snippetsResponse.data,
    collections: collectionsResponse.data
  }
}
