import { PrismaClient, Prisma } from '@prisma/client'
const prisma = new PrismaClient()

const employeeData: Prisma.EmployeeCreateInput[] = [
    {
        firstName: 'Jane',
        lastName: 'Smith',
        date_of_birth: new Date('1990-09-08T08:02:17-05:00'),
        secret: 'jane-secret'
    },
    {
        firstName: 'John',
        lastName: 'Smith',
        date_of_birth: new Date('1985-09-08T08:02:17-05:00'),
        secret: 'john-secret'
    },
]

async function main() {
    console.log(`Start seeding ...`)

    // Seed employees
    for (const u of employeeData) {
        const employee = await prisma.employee.create({
            data: u,
        })
        console.log(`Created employee with id: ${employee.id}`)
    }

    console.log(`Seeding finished.`)
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })