--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-10-13 11:56:32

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

--
-- TOC entry 4807 (class 0 OID 33341)
-- Dependencies: 220
-- Data for Name: asistentes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.asistentes (id, sub_comision_id, responsables, apellidos_nombres, dni, celular, cargo, comunidad_nativa, distrito, asistio, fecha_registro) FROM stdin;
2	\N	\N	Gonzales Garcia Jorge Luis	42536987	\N	\N	\N	\N	t	2025-10-11 16:00:05.892418
3	\N	\N	Angari Ludeña Carla	42536984	\N	\N	\N	\N	f	2025-10-11 16:00:34.873961
1	\N	\N	Juan Pérez	12345678	999888777	\N	\N	\N	t	2025-10-11 15:59:01.135698
5	\N	\N	Sosa Sandra	22536964	\N	\N	\N	\N	f	2025-10-11 16:23:08.185419
6	3	\N	Huaringa Santos	20136964	\N	\N	\N	\N	f	2025-10-11 17:02:48.174224
\.


--
-- TOC entry 4805 (class 0 OID 33332)
-- Dependencies: 218
-- Data for Name: sub_comisiones; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.sub_comisiones (id, nombre, activo) FROM stdin;
1	Chanchamayo	t
2	San Ramon	t
3	Perene	t
4	Pichanaqui	t
5	Satipo	t
6	Mazamari	t
7	Pangoa	t
8	RioTambo	t
9	Oxapampa	t
10	Villa Rica	t
11	Puerto Bermudez	t
13	Nueva comisión de prueba	f
\.


--
-- TOC entry 4815 (class 0 OID 0)
-- Dependencies: 219
-- Name: asistentes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.asistentes_id_seq', 6, true);


--
-- TOC entry 4816 (class 0 OID 0)
-- Dependencies: 217
-- Name: sub_comisiones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.sub_comisiones_id_seq', 13, true);


-- Completed on 2025-10-13 11:56:33

--
-- PostgreSQL database dump complete
--

