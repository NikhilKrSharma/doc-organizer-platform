class User {
  public id!: number;
  public username!: string;
  public email!: string;
  public password!: string;
  public role!: string;
  public createdAt!: Date; // Add createdAt property
}

export default User;
