import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';
import { Account } from './account.schema';

@Resolver(() => Account)
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Query(() => [Account])
  async accounts(): Promise<Account[]> {
    return this.accountsService.findAll();
  }

  @Query(() => Account, { nullable: true })
  async account(@Args('_id', { type: () => ID }) id: string): Promise<Account | null> {
    return this.accountsService.findOne(id);
  }

  @Mutation(() => Account)
  async createAccount(
    @Args('email') email: string,
    @Args('name') name: string,
  ): Promise<Account> {
    return this.accountsService.create({ email, name });
  }

  @Mutation(() => Account, { nullable: true })
  async updateAccount(
    @Args('_id', { type: () => ID }) id: string,
    @Args('bio', { nullable: true }) bio?: string,
    @Args('specialty', { nullable: true }) specialty?: string,
    @Args('instagramHandle', { nullable: true }) instagramHandle?: string,
    @Args('tiktokHandle', { nullable: true }) tiktokHandle?: string,
  ): Promise<Account | null> {
    return this.accountsService.update(id, { bio, specialty, instagramHandle, tiktokHandle });
  }
}
