import * as path from 'path';
import * as express from 'express';

export class SecurityValidator {
  /**
   * Valida se um path não contém path traversal
   */
  static validatePathTraversal(rootPath: string, requestedPath: string): boolean {
    try {
      let safeRequestedPath = requestedPath;
      if (path.isAbsolute(safeRequestedPath)) {
        safeRequestedPath = safeRequestedPath.replace(/^([A-Za-z]:)?[\\/]+/, '');
      }
      if (safeRequestedPath.startsWith(path.sep)) {
        safeRequestedPath = safeRequestedPath.slice(1);
      }

      const resolvedPath = path.resolve(rootPath, safeRequestedPath);
      const normalizedRoot = path.normalize(path.resolve(rootPath));
      const normalizedPath = path.normalize(resolvedPath);

      return normalizedPath === normalizedRoot || normalizedPath.startsWith(normalizedRoot + path.sep);
    } catch {
      return false;
    }
  }

  /**
   * Valida hostname
   */
  static validateHost(host: string): boolean {
    const hostnamePattern = /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
    const ipv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/;

    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') {
      return true;
    }

    if (hostnamePattern.test(host)) {
      return true;
    }

    if (ipv4Pattern.test(host)) {
      const parts = host.split('.').map(Number);
      return parts.every(part => part >= 0 && part <= 255);
    }

    return false;
  }

  /**
   * Valida porta
   */
  static validatePort(port: number): boolean {
    return Number.isInteger(port) && port >= 1024 && port <= 65535;
  }

  /**
   * Sanitiza string para uso em script JavaScript
   */
  static sanitizeForScript(input: string): string {
    return input
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t')
      .replace(/</g, '\\x3c')
      .replace(/>/g, '\\x3e');
  }
}

export class SecurityMiddleware {
  /**
   * Middleware Express para validar paths (evita path traversal)
   */
  static pathTraversalMiddleware(rootPath: string) {
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
      const decodedPath = decodeURIComponent(req.path);

      if (!SecurityValidator.validatePathTraversal(rootPath, decodedPath)) {
        res.status(403).json({
          error: 'Access Denied',
          message: 'Path traversal attempt detected'
        });
        return;
      }

      next();
    };
  }

  /**
   * Middleware para headers de segurança
   */
  static securityHeadersMiddleware() {
    return (_req: express.Request, res: express.Response, next: express.NextFunction) => {
      // Prevenir MIME sniffing
      res.setHeader('X-Content-Type-Options', 'nosniff');

      // Content Security Policy — permite webview do VS Code e acesso direto
      res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; " +
        "script-src 'self' 'wasm-unsafe-eval'; " +
        "style-src 'self' 'unsafe-inline'; " +
        "img-src 'self' data:; " +
        "font-src 'self' data:; " +
        "media-src 'self' data:; " +
        "frame-ancestors 'self' vscode-webview: http://127.0.0.1:* http://localhost:*"
      );

      // Prevenir que o navegador faça download de arquivos como tipo diferente
      res.setHeader('X-Download-Options', 'noopen');

      next();
    };
  }
}
