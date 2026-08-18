/**
 * Seed: Artistas e Eventos de Vaquejada
 * Execução: npx ts-node -r tsconfig-paths/register src/database/seed.ts
 */
import 'reflect-metadata'
import * as dotenv from 'dotenv'
dotenv.config()

import { DataSource } from 'typeorm'
import * as bcrypt from 'bcryptjs'
import { User } from '../entities/user.entity'
import { Artist } from '../entities/artist.entity'
import { Event, EventType } from '../entities/event.entity'
import { TicketBatch, BatchStatus } from '../entities/ticket-batch.entity'
import { EventArtist } from '../entities/event-artist.entity'

const AppDataSource = new DataSource({
  type: 'postgres',
  host:     process.env.DB_HOST     || 'localhost',
  port:     Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'cheguei123',
  database: process.env.DB_DATABASE || 'suaarena',
  entities: [__dirname + '/../entities/*.entity.{ts,js}'],
  synchronize: false,
})

async function seed() {
  await AppDataSource.initialize()
  console.log('📦 Conectado ao banco de dados...')

  // ── Organizador ────────────────────────────────────────────────
  const userRepo = AppDataSource.getRepository(User)
  let organizer = await userRepo.findOne({ where: { email: 'organizador@suaarena.com' } })
  if (!organizer) {
    organizer = userRepo.create({
      name:     'Arena Nordeste',
      email:    'organizador@suaarena.com',
      password: await bcrypt.hash('Arenapass@123', 10),
      role:     'organizer' as any,
    })
    organizer = await userRepo.save(organizer)
    console.log('✅ Organizador criado: organizador@suaarena.com / Arenapass@123')
  }

  // ── Artistas ────────────────────────────────────────────────────
  const artistRepo = AppDataSource.getRepository(Artist)

  const artistsData = [
    { name: 'Wesley Safadão',    genre: 'Forró / Piseiro',  bio: 'Rei do Forró, ídolo do povo nordestino e um dos maiores fenômenos do Brasil.' },
    { name: 'Zé Vaqueiro',       genre: 'Forró / Piseiro',  bio: 'A nova sensação do forró nordestino, dono de hits que dominam as playlists.' },
    { name: 'Nathanzinho Lima',  genre: 'Forró / Sertanejo',bio: 'Cantor e compositor que conquistou o Brasil com sua voz marcante.' },
    { name: 'Xand Avião',        genre: 'Forró / Axé',      bio: 'Voz inconfundível do Forró, um dos nomes mais requisitados do circuito nordestino.' },
    { name: 'Gusttavo Lima',     genre: 'Sertanejo',        bio: 'O Embaixador da música sertaneja, recordista em shows pelo Brasil.' },
    { name: 'Felipe Amorim',     genre: 'Piseiro',          bio: 'Um dos precursores do piseiro, fenômeno das plataformas digitais.' },
    { name: 'Vitor Fernandes',   genre: 'Forró / Piseiro',  bio: 'Cantor baiano que conquistou o Nordeste com batidas dançantes.' },
    { name: 'Tierry',            genre: 'Sertanejo / Forró',bio: 'Voz marcante e presença de palco incrível nas vaquejadas e festivais.' },
  ]

  const artists: Record<string, Artist> = {}
  for (const data of artistsData) {
    let artist = await artistRepo.findOne({ where: { name: data.name } })
    if (!artist) {
      artist = await artistRepo.save(artistRepo.create(data))
      console.log(`🎤 Artista criado: ${data.name}`)
    }
    artists[data.name] = artist
  }

  // ── Eventos ─────────────────────────────────────────────────────
  const eventRepo      = AppDataSource.getRepository(Event)
  const batchRepo      = AppDataSource.getRepository(TicketBatch)
  const eventArtistRepo = AppDataSource.getRepository(EventArtist)

  const now = new Date()
  const addDays = (d: number) => new Date(now.getTime() + d * 86_400_000)

  const eventsData = [
    {
      title:       'Vaquejada do Nordeste 2026',
      description: 'A maior vaquejada do Nordeste! Dois dias de muita adrenalina, forró e tradição. Venha viver a emoção da pista com os melhores artistas do Brasil. Espaço gastronômico, artesanato nordestino e muito mais.',
      type:        EventType.VAQUEJADA,
      date:        addDays(108),
      location:    'Parque de Vaquejada Luiz Gonzaga',
      address:     'Av. Maestro Lisboa, s/n - Itaperi',
      city:        'Fortaleza',
      state:       'CE',
      capacity:    8000,
      isFeatured:  true,
      artistNames: ['Wesley Safadão', 'Zé Vaqueiro', 'Xand Avião'],
      batches: [
        { name: 'Pista',         price: 80,  totalQty: 3000, startDate: addDays(107), endDate: addDays(107) },
        { name: 'Área VIP',      price: 180, totalQty: 1000, startDate: addDays(107), endDate: addDays(107) },
        { name: 'Camarote',      price: 350, totalQty: 300,  startDate: addDays(107), endDate: addDays(107) },
      ],
    },
    {
      title:       'Show: Wesley Safadão — Fortaleza',
      description: 'Wesley Safadão traz sua banda WS Produções de volta a Fortaleza para uma noite incrível. Sucessos antigos e novidades direto do novo álbum. Prepare o seu forró!',
      type:        EventType.SHOW,
      date:        addDays(113),
      location:    'Arena Castelão',
      address:     'Av. Alberto Craveiro, 2901 - Castelão',
      city:        'Fortaleza',
      state:       'CE',
      capacity:    20000,
      isFeatured:  true,
      artistNames: ['Wesley Safadão'],
      batches: [
        { name: 'Pista Norte',   price: 60,  totalQty: 8000, startDate: addDays(112), endDate: addDays(112) },
        { name: 'Pista Sul',     price: 60,  totalQty: 8000, startDate: addDays(112), endDate: addDays(112) },
        { name: 'Setor Premium', price: 140, totalQty: 2000, startDate: addDays(112), endDate: addDays(112) },
        { name: 'VIP',           price: 280, totalQty: 500,  startDate: addDays(112), endDate: addDays(112) },
      ],
    },
    {
      title:       'Festival Piseiro — Recife',
      description: 'O maior festival de piseiro do Nordeste reúne Zé Vaqueiro, Nathanzinho Lima, Felipe Amorim e Vitor Fernandes em um palco só. Uma noite histórica no coração de Recife.',
      type:        EventType.FESTIVAL,
      date:        addDays(120),
      location:    'Marco Zero',
      address:     'Praça do Marco Zero, Recife Antigo',
      city:        'Recife',
      state:       'PE',
      capacity:    15000,
      isFeatured:  true,
      artistNames: ['Zé Vaqueiro', 'Nathanzinho Lima', 'Felipe Amorim', 'Vitor Fernandes'],
      batches: [
        { name: 'Pista Geral',   price: 50,  totalQty: 10000, startDate: addDays(119), endDate: addDays(119) },
        { name: 'VIP',           price: 150, totalQty: 2000,  startDate: addDays(119), endDate: addDays(119) },
        { name: 'Camarote Sky',  price: 400, totalQty: 200,   startDate: addDays(119), endDate: addDays(119) },
      ],
    },
    {
      title:       'Vaquejada Rei do Barranco',
      description: 'Tradição, emoção e muita velocidade na pista! Shows no palco principal com Gusttavo Lima e Tierry. Arena completa com arquibancada coberta, praça de alimentação e estacionamento.',
      type:        EventType.VAQUEJADA,
      date:        addDays(128),
      location:    'Parque Agropecuário João Pessoa',
      address:     'BR-230, Km 14 - Distrito Industrial',
      city:        'João Pessoa',
      state:       'PB',
      capacity:    5000,
      isFeatured:  false,
      artistNames: ['Gusttavo Lima', 'Tierry'],
      batches: [
        { name: 'Arquibancada',  price: 40,  totalQty: 3000, startDate: addDays(127), endDate: addDays(127) },
        { name: 'Tribuna',       price: 100, totalQty: 800,  startDate: addDays(127), endDate: addDays(127) },
        { name: 'Camarote Gold', price: 250, totalQty: 200,  startDate: addDays(127), endDate: addDays(127) },
      ],
    },
    {
      title:       'Xand Avião — Natal das Estrelas',
      description: 'Xand Avião promete uma noite incrível em Natal com participação especial de Felipe Amorim. Repertório com os maiores sucessos do forró e axé.',
      type:        EventType.SHOW,
      date:        addDays(103),
      location:    'Arena das Dunas',
      address:     'Av. Sen. Salgado Filho, 1000 - Lagoa Nova',
      city:        'Natal',
      state:       'RN',
      capacity:    12000,
      isFeatured:  true,
      artistNames: ['Xand Avião', 'Felipe Amorim'],
      batches: [
        { name: 'Pista',  price: 70,  totalQty: 9000, startDate: addDays(102), endDate: addDays(102) },
        { name: 'VIP',    price: 200, totalQty: 1500, startDate: addDays(102), endDate: addDays(102) },
      ],
    },
  ]

  for (const data of eventsData) {
    const exists = await eventRepo.findOne({ where: { title: data.title } })
    if (exists) { console.log(`⏭  Evento já existe: ${data.title}`); continue }

    const event = await eventRepo.save(eventRepo.create({
      title:       data.title,
      description: data.description,
      type:        data.type,
      date:        data.date,
      location:    data.location,
      address:     data.address,
      city:        data.city,
      state:       data.state,
      capacity:    data.capacity,
      isFeatured:  data.isFeatured,
      organizerId: organizer.id,
    }))

    // Lotes
    for (const b of data.batches) {
      await batchRepo.save(batchRepo.create({
        eventId:   event.id,
        name:      b.name,
        price:     b.price,
        quantity:  b.totalQty,
        sold:      0,
        status:    BatchStatus.ACTIVE,
        startDate: b.startDate,
        endDate:   b.endDate,
      }))
    }

    // Artistas no evento
    let order = 1
    for (const name of data.artistNames) {
      if (artists[name]) {
        await eventArtistRepo.save(eventArtistRepo.create({
          eventId:  event.id,
          artistId: artists[name].id,
          order:    order++,
        }))
      }
    }

    console.log(`🎪 Evento criado: ${data.title} (${data.batches.length} lotes, ${data.artistNames.length} artistas)`)
  }

  console.log('\n✅ Seed concluído!')
  console.log('─────────────────────────────────────────')
  console.log('Acesso organizador:')
  console.log('  E-mail:  organizador@suaarena.com')
  console.log('  Senha:   Arenapass@123')
  console.log('─────────────────────────────────────────')
  await AppDataSource.destroy()
}

seed().catch((err) => { console.error('❌ Erro no seed:', err); process.exit(1) })
