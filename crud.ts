import { prisma } from "./lib/prisma";

async function run() {
  //   const createUser = await prisma.user.create({
  //     data: {
  //       name: "Alif Hassain",
  //       email: "alif@next.com",
  //     },
  //   });

  //   console.log("Created user :", createUser);

  //   //? create post for id = 1
  //   const createPost = await prisma.post.create({
  //     data: {
  //       title: "This is title",
  //       content: "This is a content",
  //       authorId: 5,
  //     },
  //   });
  //   console.log("Created post", createPost);

  // ? create profile
  // const createProfile = await prisma.profile.create({
  //   data: {
  //     bio: "This is bio section",
  //     userId: 1,
  //   },
  // });
  // console.log("Create profile", createProfile);

  //? Retrive all user
  // const users = await prisma.user.findMany({
  // include: {
  //   posts: true,
  //   profile: true,
  // },
  //   select: {
  //     id:true,
  //     name:true,
  //     email:true,
  //     posts: true,
  //     profile: true,
  //   },
  // });
  // console.dir(users, { depth: Infinity });

  //? Update user data
  // const updateUser = await prisma.profile.update({
  //   where: {
  //     userId: 1,
  //   },
  //   data: {
  //     bio: "Next Level Web Programmer",
  //     dateOfBirth: "2025-12-26T15:53:05.705Z",
  //   },
  //   select: {
  //     id: true,
  //     bio: true,
  //     user: {
  //       select: {
  //         name: true,
  //         email: true,
  //       },
  //     },
  //   },
  // });
  // console.log(updateUser);

  //? Delete user
  // const deleteUser = await prisma.user.delete({
  //   where : {
  //     id: 2
  //   }
  // })
  // console.log(deleteUser);

  //? get user data by id
  // const getUserDataById = await prisma.user.findUnique({
  //   where: {
  //     id: 2,
  //   },
  //   include: {
  //     posts: true,
  //     profile: true,
  //   },
  // });
  // console.log(getUserDataById);

  const upsertUser = await prisma.user.upsert({
    where: {
      email: "jkr@ph.com",
    },
    update: {
      name: "Jhankar Mahbub 2",
    },
    create: {
      name: "Jhankar Mahbub 3",
      email: "jkr@ph.com",
    },
  });
  console.log(upsertUser);
}
run();
