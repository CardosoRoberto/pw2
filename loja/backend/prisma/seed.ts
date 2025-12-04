import { PrismaClient } from '@prisma/client';
import { UserTypes } from '../src/resources/userType/userType.constants';

const prisma = new PrismaClient();

async function main() {
return await prisma.userType.createMany({
data: [
{ id: String(UserTypes.ADMIN), label: "admin" },
{ id: String(UserTypes.CLIENT), label: "client" },
],
skipDuplicates: true,
});
}


main()
.then(async () => {
await prisma.$disconnect();
})
.catch(async (e) => {
console.error(e);
await prisma.$disconnect();
});