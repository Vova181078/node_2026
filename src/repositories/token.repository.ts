import { FilterQuery } from "mongoose"; // додай цей імпорт зверху
import { Token } from "../models/token.model.js";
import { IToken } from "../interfaces/token.interface.js";

class TokenRepository {
    public async create(dto: Partial<IToken>): Promise<IToken> {
        return await Token.create(dto);
    }

    public async findByParams(
        params: FilterQuery<IToken>,
    ): Promise<IToken | null> {
        return await Token.findOne(params);
    }

    public async findByRefreshToken(
        refreshToken: string,
    ): Promise<IToken | null> {
        return await Token.findOne({ refreshToken });
    }

    public async deleteByRefreshToken(
        refreshToken: string,
    ): Promise<IToken | null> {
        return await Token.findOneAndDelete({ refreshToken });
    }

    public async deleteAllByUserId(userId: string) {
        return await Token.deleteMany({ _userId: userId });
    }
}

export const tokenRepository = new TokenRepository();
