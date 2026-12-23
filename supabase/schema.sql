-- 커피 리뷰 테이블
create table coffee_reviews (
  id bigint generated always as identity primary key,
  name text not null,          -- 커피명
  origin text not null,        -- 원산지 지역
  rating int not null check (rating between 1 and 5),
  review text not null,        -- 후기
  created_at timestamptz not null default now()
);

-- 학습용 정책: 인증 없이 조회/등록/수정/삭제 허용
alter table coffee_reviews enable row level security;

create policy "public all" on coffee_reviews
  for all using (true) with check (true);