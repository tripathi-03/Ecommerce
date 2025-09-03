import { ApiProperty } from '@nestjs/swagger';

export class UserDataDto {
  @ApiProperty({
    example: 'divyanshutest9834@yopmail.com',
    description: 'User email',
  })
  email: string;

  @ApiProperty({
    example: '70a7e166-0132-4189-a875-c80d9b3a7fc9',
    description: 'User ID',
  })
  userId: string;
}

export class LoginResponseDto {
  @ApiProperty({ example: 200, description: 'HTTP status code' })
  statusCode: number;

  @ApiProperty({
    example: 'Successfully logged in',
    description: 'Response message',
  })
  message: string;

  @ApiProperty({ type: UserDataDto, description: 'User details' })
  data: UserDataDto;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNhY2hpbnRlc3Q5ODM0QHlvcG1haWwuY29tIiwibmFtZSI6IlRlc3QiLCJyb2xlSWQiOiIyNTZmN2RmOS00MWI3LTQ4YWMtYWNhNC02ZWJjNzc0ZDVhZDYiLCJpYXQiOjE3MzkxNjQ2MTcsImV4cCI6MTczOTc2OTQxN30.wqQlcZZTMXuJzELjml-NmPmExD1N13M9Fe5_D2p_VOc',
    description: 'JWT Access Token',
  })
  acess_token: string;
}
