// Set-CODE

const userIds = new Set<number>();

// TESTS

userIds.add(1);
userIds.add(2);
userIds.add(3);

// userIds.add("123");
// userIds.add({ name: "Max" });

// Map-CODE

// 添加export形成独立的模块
export type User = {
  name: string;
  age: number;
};

const userMap = new Map<number, User>();

userMap.set(1, { name: "Max", age: 30 });
userMap.set(2, { name: "Manuel", age: 31 });

// userMap.set("3", { name: "Anna", age: 29 });

// userMap.set(3, "123");
