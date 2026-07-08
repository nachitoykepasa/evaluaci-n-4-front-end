import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://pmierzitfgxwnorpgcox.supabase.co'
const supabaseKey = 'sb_publishable_qSZXXLeeeIMMSzIsOgJSDw_I_FmofkV'

export const supabase = createClient(supabaseUrl, supabaseKey)