import { IsEmail, IsNotEmpty, MinLength, MaxLength, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({
    example: 'John',
    description: 'First name',
  })
  @IsNotEmpty()
  @MaxLength(255)
  firstName!: string;

  @ApiProperty({
    example: 'Doe',
    description: 'Last name',
  })
  @IsNotEmpty()
  @MaxLength(255)
  lastName!: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'Email address',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    example: 'Password123!',
    description: 'User password (min 6, max 50 characters)',
  })
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(50)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message:
      'Password must contain at least one uppercase letter, one lowercase letter, and one number',
  })
  password!: string;

  @ApiProperty({
    example: 'Password123!',
    description: 'Confirm password',
  })
  @IsNotEmpty()
  confirmPassword!: string;
}
