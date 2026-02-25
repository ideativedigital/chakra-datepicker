import { createContext } from '@chakra-ui/react'
import { RefObject } from 'react'

type PortalledContentContext = {
  contentRef?: RefObject<HTMLElement>
}

export const [PortalledContentProvider, useCurrentPortalContent] = createContext<PortalledContentContext>({
  name: 'PortalledContentContext',
  defaultValue: {}
})

export const usePortalledContentRef = (defaultRef?: React.RefObject<HTMLElement>) => {
  const context = useCurrentPortalContent()
  return defaultRef ?? context.contentRef
}
