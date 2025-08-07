# Sử dụng image Node.js chính thức
FROM node:16

# Thiết lập thư mục làm việc
WORKDIR /app

# Sao chép package.json và package-lock.json
COPY package*.json ./

# Cài đặt các phụ thuộc
RUN npm install

# Sao chép toàn bộ mã nguồn
COPY . .

# Mở cổng 3000 (hoặc cổng bạn dùng cho backend)
EXPOSE 3000

# Chạy ứng dụng
CMD ["node", "server.js"]