import prisma from '../database'

export const documentRepository = {
  async create(data: {
    name: string
    size: number
    path: string
    mimeType: string
    status: string
  }) {
    return prisma.document.create({ data })
  },

  async findAll() {
    return prisma.document.findMany({
      orderBy: { uploadedAt: 'desc' },
    })
  },

  async findById(id: string) {
    return prisma.document.findUnique({ where: { id } })
  },

  async updateStatus(id: string, status: string) {
    return prisma.document.update({ where: { id }, data: { status } })
  },
}
