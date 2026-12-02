import { BASE_CONFIG } from '@config/config'
import { config } from '@keystatic/core'
import { onepagerKeystatic } from '@shared/onepager/cms/keystaticSite'
import { KEYSTATIC_STORAGE_KIND } from 'astro:env/client'

export default config({
  storage: {
    // https://keystatic.com/docs/github-mode#setting-up-git-hub-mode
    kind: KEYSTATIC_STORAGE_KIND,
    repo: {
      owner: 'FixMyBerlin',
      name: BASE_CONFIG.GITHUB_REPO_NAME,
    },
  },
  ui: {
    brand: {
      name: BASE_CONFIG.CMS_NAME,
      mark: () => <img src={BASE_CONFIG.CMS_LOGO_PATH} height={27} />,
    },
    navigation: onepagerKeystatic.navigation,
  },
  singletons: onepagerKeystatic.singletons,
  collections: onepagerKeystatic.collections,
})
