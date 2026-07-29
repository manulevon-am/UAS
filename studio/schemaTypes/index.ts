import {post} from './post'
import {category} from './category'
import {blockContent, youtube, facebook} from './blockContent'
import {localeString, localeText, localeBlockContent} from './locale'

export const schemaTypes = [
  // documents
  post,
  category,
  // objects
  blockContent,
  youtube,
  facebook,
  localeString,
  localeText,
  localeBlockContent,
]
