--
-- PostgreSQL database dump
--

\restrict aMj4BRquqp7JvPXpdvRgqhFaROOCo70DG0Uc51p9L4xbRRjZLKv51p7PVQoXpbn

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: admins; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.admins (
    id integer NOT NULL,
    email character varying NOT NULL,
    password character varying NOT NULL,
    full_name character varying NOT NULL,
    role character varying
);


ALTER TABLE public.admins OWNER TO postgres;

--
-- Name: admins_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.admins_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.admins_id_seq OWNER TO postgres;

--
-- Name: admins_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.admins_id_seq OWNED BY public.admins.id;


--
-- Name: patient_documents; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.patient_documents (
    id integer NOT NULL,
    patient_id integer,
    file_name character varying NOT NULL,
    file_path character varying NOT NULL,
    uploaded_at timestamp without time zone
);


ALTER TABLE public.patient_documents OWNER TO postgres;

--
-- Name: patient_documents_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.patient_documents_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.patient_documents_id_seq OWNER TO postgres;

--
-- Name: patient_documents_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.patient_documents_id_seq OWNED BY public.patient_documents.id;


--
-- Name: patients; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.patients (
    id integer NOT NULL,
    full_name character varying NOT NULL,
    birth_date date NOT NULL,
    gender character varying NOT NULL,
    phone character varying NOT NULL,
    email character varying,
    address character varying,
    diagnosis text,
    doctor character varying,
    status character varying,
    photo_url character varying,
    created_at timestamp without time zone
);


ALTER TABLE public.patients OWNER TO postgres;

--
-- Name: patients_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.patients_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.patients_id_seq OWNER TO postgres;

--
-- Name: patients_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.patients_id_seq OWNED BY public.patients.id;


--
-- Name: admins id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admins ALTER COLUMN id SET DEFAULT nextval('public.admins_id_seq'::regclass);


--
-- Name: patient_documents id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.patient_documents ALTER COLUMN id SET DEFAULT nextval('public.patient_documents_id_seq'::regclass);


--
-- Name: patients id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.patients ALTER COLUMN id SET DEFAULT nextval('public.patients_id_seq'::regclass);


--
-- Data for Name: admins; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.admins (id, email, password, full_name, role) FROM stdin;
1	admin@aurum.kz	123456	Главный администратор	Администратор
\.


--
-- Data for Name: patient_documents; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.patient_documents (id, patient_id, file_name, file_path, uploaded_at) FROM stdin;
\.


--
-- Data for Name: patients; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.patients (id, full_name, birth_date, gender, phone, email, address, diagnosis, doctor, status, photo_url, created_at) FROM stdin;
1	Алиев Нурсултан Ерланович	1998-04-12	Мужской	+7 701 222 11 33	n.aliyev@mail.kz	Алматы, ул. Абая 25	ОРВИ, высокая температура	Доктор Айбек Садыков	Активный		\N
2	Смагулова Айдана Маратовна	2001-09-03	Женский	+7 707 555 44 22	aidana.s@mail.kz	Астана, пр. Кабанбай батыра 10	Гастрит, боли в желудке	Доктор Жанна Муратова	Активный		\N
3	Ким Артем Сергеевич	1995-12-19	Мужской	+7 777 123 45 67	artem.kim@mail.kz	Алматы, мкр. Самал 3	Аллергический ринит	Доктор Асель Нурпеисова	Активный		\N
4	Омарова Динара Болатовна	1989-06-25	Женский	+7 705 888 99 11	dinara.o@mail.kz	Шымкент, ул. Тауке хана 41	Плановый осмотр	Доктор Тимур Ахметов	Активный		\N
5	Нурланов Дамир Серикович	1978-02-14	Мужской	+7 702 333 22 44	damir.n@mail.kz	Караганда, ул. Гоголя 12	Артериальная гипертензия	Доктор Айбек Садыков	Неактивный		\N
6	Ахметова Мадина Ермековна	2004-11-08	Женский	+7 700 456 78 90	madina.a@mail.kz	Алматы, ул. Сатпаева 88	Анемия, слабость	Доктор Жанна Муратова	Активный		\N
7	Пак Виктор Андреевич	1992-03-30	Мужской	+7 747 654 32 10	viktor.p@mail.kz	Астана, ул. Сыганак 18	Бронхит	Доктор Тимур Ахметов	Активный		\N
8	Тлеубаева Сауле Нурлановна	1985-07-17	Женский	+7 776 111 22 33	saule.t@mail.kz	Алматы, ул. Розыбакиева 140	Мигрень, головные боли	Доктор Асель Нурпеисова	Неактивный		\N
9	Ермеков Арман Талгатович	1990-05-12	Мужской	+7 701 111 11 01	arman1@mail.kz	Алматы	Гастрит	Доктор Айбек Садыков	Активный		\N
10	Садықова Алина Руслановна	1998-07-21	Женский	+7 701 111 11 02	alina2@mail.kz	Алматы	ОРВИ	Доктор Асель Нурпеисова	Активный		\N
11	Турсынов Нурсултан Бекович	1987-03-11	Мужской	+7 701 111 11 03	nur3@mail.kz	Алматы	Бронхит	Доктор Тимур Ахметов	Неактивный		\N
12	Жумабаева Динара Канатовна	1995-09-01	Женский	+7 701 111 11 04	din4@mail.kz	Алматы	Мигрень	Доктор Жанна Муратова	Активный		\N
13	Алиев Тимур Серикович	1993-06-18	Мужской	+7 701 111 11 05	tim5@mail.kz	Алматы	Ангина	Доктор Айбек Садыков	Активный		\N
14	Мусина Камилла Ерлановна	2000-12-14	Женский	+7 701 111 11 06	kam6@mail.kz	Алматы	Аллергия	Доктор Асель Нурпеисова	Активный		\N
15	Сулейменов Артур Маратович	1989-01-27	Мужской	+7 701 111 11 07	art7@mail.kz	Алматы	Давление	Доктор Тимур Ахметов	Неактивный		\N
16	Иманова Жансая Талгатовна	1997-04-22	Женский	+7 701 111 11 08	zhan8@mail.kz	Алматы	ОРВИ	Доктор Жанна Муратова	Активный		\N
17	Ахметов Руслан Бахытович	1992-10-17	Мужской	+7 701 111 11 09	rus9@mail.kz	Алматы	Тонзиллит	Доктор Айбек Садыков	Активный		\N
18	Нуржанова Айгерим Сериковна	1996-11-29	Женский	+7 701 111 11 10	aig10@mail.kz	Алматы	Анемия	Доктор Асель Нурпеисова	Активный		\N
19	Ким Денис Сергеевич	1991-02-08	Мужской	+7 701 111 11 11	den11@mail.kz	Алматы	Астма	Доктор Тимур Ахметов	Неактивный		\N
20	Омарова Дина Ермековна	2001-08-15	Женский	+7 701 111 11 12	din12@mail.kz	Алматы	Цистит	Доктор Жанна Муратова	Активный		\N
21	Беков Даурен Нурланович	1988-06-09	Мужской	+7 701 111 11 13	bek13@mail.kz	Алматы	Грипп	Доктор Айбек Садыков	Активный		\N
22	Смагулова Аружан Маратовна	1999-03-03	Женский	+7 701 111 11 14	aru14@mail.kz	Алматы	ОРВИ	Доктор Асель Нурпеисова	Активный		\N
23	Жаксылыков Мади Русланович	1994-09-19	Мужской	+7 701 111 11 15	mad15@mail.kz	Алматы	Панкреатит	Доктор Тимур Ахметов	Активный		\N
24	Тлеубаева Асия Канатовна	1997-01-13	Женский	+7 701 111 11 16	asi16@mail.kz	Алматы	Головная боль	Доктор Жанна Муратова	Активный		\N
25	Нургалиев Самат Бекович	1985-12-12	Мужской	+7 701 111 11 17	sam17@mail.kz	Алматы	Язва	Доктор Айбек Садыков	Неактивный		\N
26	Абдрахманова Диана Сериковна	2002-05-07	Женский	+7 701 111 11 18	dia18@mail.kz	Алматы	Аллергия	Доктор Асель Нурпеисова	Активный		\N
27	Касымов Ильяс Талгатович	1990-07-30	Мужской	+7 701 111 11 19	ily19@mail.kz	Алматы	Простуда	Доктор Тимур Ахметов	Активный		\N
28	Есимова Малика Ермековна	1998-11-11	Женский	+7 701 111 11 20	mal20@mail.kz	Алматы	ОРВИ	Доктор Жанна Муратова	Активный		\N
29	Токтаров Азамат Русланович	1993-04-04	Мужской	+7 701 111 11 21	aza21@mail.kz	Алматы	Аритмия	Доктор Айбек Садыков	Активный		\N
30	Даулетова Алия Маратовна	2000-10-10	Женский	+7 701 111 11 22	ali22@mail.kz	Алматы	Анемия	Доктор Асель Нурпеисова	Активный		\N
\.


--
-- Name: admins_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.admins_id_seq', 2, true);


--
-- Name: patient_documents_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.patient_documents_id_seq', 1, false);


--
-- Name: patients_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.patients_id_seq', 30, true);


--
-- Name: admins admins_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admins
    ADD CONSTRAINT admins_pkey PRIMARY KEY (id);


--
-- Name: patient_documents patient_documents_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.patient_documents
    ADD CONSTRAINT patient_documents_pkey PRIMARY KEY (id);


--
-- Name: patients patients_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_pkey PRIMARY KEY (id);


--
-- Name: ix_admins_email; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX ix_admins_email ON public.admins USING btree (email);


--
-- Name: ix_admins_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_admins_id ON public.admins USING btree (id);


--
-- Name: ix_patient_documents_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_patient_documents_id ON public.patient_documents USING btree (id);


--
-- Name: ix_patients_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_patients_id ON public.patients USING btree (id);


--
-- Name: patient_documents patient_documents_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.patient_documents
    ADD CONSTRAINT patient_documents_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id);


--
-- PostgreSQL database dump complete
--

\unrestrict aMj4BRquqp7JvPXpdvRgqhFaROOCo70DG0Uc51p9L4xbRRjZLKv51p7PVQoXpbn

