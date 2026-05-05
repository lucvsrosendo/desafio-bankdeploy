import { Box } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'

export function Layout() {
  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      <Outlet />
    </Box>
  )
}
