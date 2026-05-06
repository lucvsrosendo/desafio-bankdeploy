import {
  Box,
  Button,
  CardBody,
  CardRoot,
  Center,
  Container,
  Heading,
  Input,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
  const navigate = useNavigate()
  const { isLoggedIn, user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isLoggedIn && user) {
      navigate(`/conta/${user.id}`, { replace: true })
    }
  }, [isLoggedIn, user, navigate])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const result = await login({ email: email.trim(), password })
      if (result.ok) {
        navigate(`/conta/${result.user.id}`)
      } else {
        setError('E-mail ou senha inválidos.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Center py={{ base: 12, md: 20 }} px={4}>
      <Container maxW="sm">
        <CardRoot variant="elevated" shadow="md">
          <CardBody>
            <Stack gap={6}>
              <Box>
                <Heading size="lg">Acesse sua conta</Heading>
                <Text color="fg.muted" fontSize="sm" mt={2}>
                  Demo: <strong>lucas@dio.bank</strong> / senha <strong>123456</strong>
                </Text>
              </Box>
              <form onSubmit={handleSubmit}>
                <Stack gap={4}>
                  <Stack gap={1}>
                    <Text fontWeight="medium" fontSize="sm">
                      E-mail
                    </Text>
                    <Input
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(ev) => setEmail(ev.target.value)}
                      required
                    />
                  </Stack>
                  <Stack gap={1}>
                    <Text fontWeight="medium" fontSize="sm">
                      Senha
                    </Text>
                    <Input
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(ev) => setPassword(ev.target.value)}
                      required
                    />
                  </Stack>
                  {error ? (
                    <Text color="red.600" fontSize="sm">
                      {error}
                    </Text>
                  ) : null}
                  <Button type="submit" loading={loading} width="full">
                    Entrar
                  </Button>
                </Stack>
              </form>
            </Stack>
          </CardBody>
        </CardRoot>
      </Container>
    </Center>
  )
}
