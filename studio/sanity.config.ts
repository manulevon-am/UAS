import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'

import {StudioLayout} from './components/StudioLayout'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'UAS News',

  projectId: 'whxt3vgu',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  studio: {
    components: {
      // Bigger, coloured field labels across the whole Studio.
      layout: StudioLayout,
    },
  },
})
