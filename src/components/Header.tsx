import { Box, Button, Container, Flex, Heading, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export function Header() {
  const { isLoggedIn, user, logout } = useAuth()

  return (
    <Box as="header" borderBottomWidth="1px" bg="white" py={3}>
      <Container maxW="container.lg">
        <Flex align="center" justify="space-between" gap={4}>
          <Heading size="md" letterSpacing="tight">
            Dio Bank
          </Heading>
          <Flex align="center" gap={4}>
            {isLoggedIn && user ? (
              <>
                <RouterLink to={`/conta/${user.id}`}>
                  <Text color="blue.600" fontWeight="medium" fontSize="sm">
                    Minha conta
                  </Text>
                </RouterLink>
                <RouterLink to={`/conta/${user.id}/info`}>
                  <Text color="blue.600" fontWeight="medium" fontSize="sm">
                    Meus dados
                  </Text>
                </RouterLink>
                <Button colorPalette="red" variant="outline" size="sm" onClick={logout}>
                  Sair
                </Button>
              </>
            ) : null}
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}
