import { inject, injectable } from "inversify";
import { IAuthService } from "../services/IAuthService";
import { CreateUserDTO } from "../dtos/CreateUserDto";
import { User } from "../models/UserModel";
import { IAuthRepository } from "../repositories/IAuthRepository";
import bcrypt from "bcryptjs";
import { ServiceMessage } from "../types/ServiceMessage";
import { generateToken } from "../helpers/generateToken";
import { IIdentityRedisService } from "../../infrastructure/redis/IIdentityRedisService";
import { UserEventPublisher } from "../../infrastructure/kafka/UserEventPublisher";
import { logger } from "../../../config/logger";

@injectable()
export class AuthService implements IAuthService {
  private _authRepository: IAuthRepository;
  private _redisService: IIdentityRedisService;
  private _eventPublisher: UserEventPublisher;

  constructor(
    @inject("IAuthRepository") authRepository: IAuthRepository,
    @inject("IIdentityRedisService") redisService: IIdentityRedisService,
    @inject("UserEventPublisher") userEventPublisher: UserEventPublisher
  ) {
    this._authRepository = authRepository;
    this._redisService = redisService;
    this._eventPublisher = userEventPublisher;
  }

  async register(
    createUserDto: CreateUserDTO
  ): Promise<ServiceMessage<{ token: string; userId: string }>> {
    const { name, surname, email, password } = createUserDto;
    const existingUser = await this._authRepository.findByEmail(email);
    if (existingUser) {
      return new ServiceMessage(false, "Sorry this email already registered...");
    }

    try {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const newUser = new User({
        name,
        surname,
        email,
        password: hashedPassword,
        role: "user",
        isDeleted: false,
        deletedAt: null,
        isAvailable: true,
      });

      const newUserData = await this._authRepository.create(newUser);

      if (!newUserData) {
        throw new Error("Failed to save the user. AuthRepository returned null.");
      }

      try {
        await this._eventPublisher.publishUserEvent({
          userId: newUserData._id.toString(),
          isAvailable: true,
          eventType: "USER_CREATED",
        });
      } catch (eventError) {
        logger.error(`[Error at: AuthService - create - publishUserEvent()] , ${eventError}`);
      }

      // Updated: pass 3 args as expected
      const token = generateToken(
        { id: newUserData._id, email: newUserData.email, role: newUserData.role }
      );

      await this._redisService.setToken(newUserData._id.toString(), token, 3600);

      return new ServiceMessage(true, "Registration is successful...", {
        token,
        userId: newUserData._id.toString(),
      });
    } catch (error) {
      return new ServiceMessage(false, `Error in saving user: ${error}`);
    }
  }

  async login(
    email: string,
    password: string
  ): Promise<ServiceMessage<{ token: string; userId: string }>> {
    const user = await this._authRepository.findByEmail(email);
    if (!user) {
      return new ServiceMessage(false, "Invalid email or password...");
    }

    try {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return new ServiceMessage(false, "Invalid email or password...");
      }
    } catch (error) {
      return new ServiceMessage(false, `Error during password comparison: ${error}`);
    }

    try {
      // Updated: pass 3 args as expected
      const token = generateToken(
        { id: user._id, email: user.email, role: user.role }
      );

      await this._redisService.setToken(user._id.toString(), token, 3600);

      return new ServiceMessage(true, "Login successful", {
        token,
        userId: user._id.toString(),
      });
    } catch (error) {
      return new ServiceMessage(false, `Error during token generation: ${error}`);
    }
  }

  async logout(userId: string): Promise<ServiceMessage<void>> {
    try {
      await this._redisService.removeToken(userId);
      return new ServiceMessage(true, "Logout successful");
    } catch (error) {
      return new ServiceMessage(false, error);
    }
  }
}
