import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'whxt3vgu',
    dataset: 'production',
  },
  // Hostname for the hosted Studio → https://uas-news.sanity.studio
  // If this name is taken, change it here and re-run `npx sanity deploy`.
  studioHost: 'uas-news',
  deployment: {
    appId: 'zgkutugu3gd1hk0z3mnyi6id',
  },
})
