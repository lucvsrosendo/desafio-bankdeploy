import {
  Box,
  CardBody,
  CardHeader,
  CardRoot,
  CardTitle,
  Container,
  Heading,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ContaInfo() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { isLoggedIn, user } = useAuth()

  useEffect(() => {
    if (!isLoggedIn || !user) return
    if (id !== user.id) {
      navigate('/', { replace: true })
    }
  }, [id, user, isLoggedIn, navigate])

  if (!user || id !== user.id) {
    return null
  }

  return (
    <Container maxW="container.sm" py={10}>
      <Stack gap={8}>
        <Heading size="xl">Seus dados</Heading>
        <CardRoot variant="elevated">
          <CardHeader>
            <CardTitle>Perfil</CardTitle>
          </CardHeader>
          <CardBody>
            <Stack gap={4}>
              <Box>
                <Text fontSize="xs" color="fg.muted" fontWeight="medium">
                  Nome
                </Text>
                <Text fontSize="lg">{user.name}</Text>
              </Box>
              <Box>
                <Text fontSize="xs" color="fg.muted" fontWeight="medium">
                  E-mail
                </Text>
                <Text fontSize="lg">{user.email}</Text>
              </Box>
              <Box>
                <Text fontSize="xs" color="fg.muted" fontWeight="medium">
                  ID da conta
                </Text>
                <Text fontSize="lg">{user.id}</Text>
              </Box>
            </Stack>
          </CardBody>
        </CardRoot>
      </Stack>
    </Container>
  )
}
