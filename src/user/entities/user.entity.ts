import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field({ description: 'Example field (placeholder)' })
  id: string;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  phoneNumber: string;
}

//getUsers
@ObjectType()
export class UsersResponse {
  @Field(() => Int)
  status: number;

  @Field(() => [User])
  data: User[];

  @Field(() => Int)
  count: number;
}
