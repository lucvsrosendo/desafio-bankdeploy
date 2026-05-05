import {
  Box,
  Button,
  CardBody,
  CardHeader,
  CardRoot,
  CardTitle,
  Container,
  Heading,
  Separator,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Transaction } from '../domain/session'
import { useAuth } from '../contexts/AuthContext'
import { fetchBrlToUsdRate, formatUsd } from '../services/exchange/brlToUsd'

function formatBrl(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export default function Conta() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { isLoggedIn, user, transactions, deposit, withdraw } = useAuth()
  const [usdRate, setUsdRate] = useState<number | null>(null)
  const [txError, setTxError] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoggedIn || !user) return
    if (id !== user.id) {
      navigate('/', { replace: true })
    }
  }, [id, user, isLoggedIn, navigate])

  useEffect(() => {
    let cancelled = false
    void fetchBrlToUsdRate().then((rate) => {
      if (!cancelled) setUsdRate(rate)
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (!user || id !== user.id) {
    return null
  }

  const accountUser = user

  const balanceUsd =
    usdRate !== null ? accountUser.balance * usdRate : null

  function handleDeposit() {
    setTxError(null)
    deposit(100)
  }

  function handleWithdraw() {
    setTxError(null)
    if (accountUser.balance < 50) {
      setTxError('Saldo insuficiente para sacar R$ 50,00.')
      return
    }
    withdraw(50)
  }

  const visibleTx = [...transactions].reverse().slice(0, 12)

  return (
    <Container maxW="container.lg" py={10}>
      <Stack gap={8}>
        <Box>
          <Heading size="xl">Olá, {accountUser.name}</Heading>
          <Text color="fg.muted" mt={2}>
            Saldo e extrato persistidos neste navegador após o login.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
          <CardRoot variant="subtle">
            <CardHeader>
              <CardTitle>Saldo</CardTitle>
            </CardHeader>
            <CardBody>
              <Stack gap={3}>
                <Text fontSize="3xl" fontWeight="bold">
                  {formatBrl(accountUser.balance)}
                </Text>
                {balanceUsd !== null ? (
                  <Text color="fg.muted" fontSize="sm">
                    Referência em dólar (Frankfurter API):{' '}
                    {formatUsd(balanceUsd)}
                  </Text>
                ) : (
                  <Text color="fg.muted" fontSize="sm">
                    Cotação USD indisponível no momento.
                  </Text>
                )}
                <Separator />
                <Text fontSize="xs" color="fg.muted">
                  A conversão é apenas ilustrativa e usa taxa do dia útil mais recente
                  retornada pela API.
                </Text>
              </Stack>
            </CardBody>
          </CardRoot>

          <CardRoot variant="subtle">
            <CardHeader>
              <CardTitle>Movimentar (demo)</CardTitle>
            </CardHeader>
            <CardBody>
              <Stack gap={3}>
                <Text fontSize="sm" color="fg.muted">
                  Depósito de R$ 100 ou saque de R$ 50. O histórico fica em{' '}
                  <code>localStorage</code> neste domínio.
                </Text>
                <Stack direction="row" gap={3} flexWrap="wrap">
                  <Button onClick={handleDeposit}>Depositar R$ 100</Button>
                  <Button variant="outline" onClick={handleWithdraw}>
                    Sacar R$ 50
                  </Button>
                </Stack>
                {txError ? (
                  <Text color="red.600" fontSize="sm">
                    {txError}
                  </Text>
                ) : null}
              </Stack>
            </CardBody>
          </CardRoot>
        </SimpleGrid>

        <CardRoot>
          <CardHeader>
            <CardTitle>Extrato recente</CardTitle>
          </CardHeader>
          <CardBody>
            {visibleTx.length === 0 ? (
              <Text color="fg.muted" fontSize="sm">
                Nenhuma movimentação registrada neste dispositivo.
              </Text>
            ) : (
              <Stack gap={0}>
                {visibleTx.map((tx) => (
                  <TxRow key={tx.id} tx={tx} />
                ))}
              </Stack>
            )}
          </CardBody>
        </CardRoot>
      </Stack>
    </Container>
  )
}

function TxRow({ tx }: { tx: Transaction }) {
  const label = tx.type === 'DEPOSIT' ? 'Depósito' : 'Saque'
  const signal = tx.type === 'DEPOSIT' ? '+' : '-'
  return (
    <Stack
      direction="row"
      justify="space-between"
      align="center"
      py={3}
      borderBottomWidth="1px"
    >
      <Box>
        <Text fontWeight="medium">{label}</Text>
        <Text fontSize="xs" color="fg.muted">
          {new Date(tx.createdAt).toLocaleString('pt-BR')}
        </Text>
      </Box>
      <Text
        fontWeight="semibold"
        color={tx.type === 'DEPOSIT' ? 'green.600' : 'red.600'}
      >
        {signal}{' '}
        {new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(tx.amount)}
      </Text>
    </Stack>
  )
}
