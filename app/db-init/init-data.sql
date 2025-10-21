-- Insert members
INSERT INTO members (name, nickname, display_name, instrument, voice, hierarchy, phone, email, date_of_birth, date_of_entry)
VALUES
('João Martins', 'Joca', 'João "Joca" Martins', 'Guitarra', 'Voz 3', 'caloiro', '912345678', 'j.martins@tuist.pt', '2002-04-14', '2023-09-01'),
('Miguel Almeida', 'Mikas', 'Miguel "Mikas" Almeida', 'Cavaquinho', 'Voz 2', 'caloiro', '913245678', 'm.almeida@tuist.pt', '2002-05-20', '2023-09-01'),
('Pedro Santos', 'Pedrinho', 'Pedro "Pedrinho" Santos', 'Bandolim', 'Voz 3', 'caloiro', '914123456', 'p.santos@tuist.pt', '2003-01-10', '2023-09-01'),
('Ricardo Neves', 'Ricky', 'Ricardo "Ricky" Neves', 'Acordeão', 'Voz 1', 'caloiro', '915987654', 'r.neves@tuist.pt', '2002-08-25', '2023-09-01'),
('Tiago Ribeiro', 'Tico', 'Tiago "Tico" Ribeiro', 'Pandeireta', 'Voz 3', 'caloiro', '916111111', 't.ribeiro@tuist.pt', '2003-02-17', '2023-09-01'),
('Diogo Costa', 'Didi', 'Diogo "Didi" Costa', 'Guitarra', 'Voz 2', 'veterano', '917222222', 'd.costa@tuist.pt', '2001-03-10', '2021-09-01'),
('André Rocha', 'Dé', 'André "Dé" Rocha', 'Bandolim', 'Voz 3', 'veterano', '918333333', 'a.rocha@tuist.pt', '2000-11-30', '2020-09-01'),
('Bruno Fernandes', 'Bubu', 'Bruno "Bubu" Fernandes', 'Cavaquinho', 'Voz 1', 'veterano', '919444444', 'b.fernandes@tuist.pt', '2001-06-21', '2020-09-01'),
('João Costa', 'Costinha', 'João "Costinha" Costa', 'Pandeireta', 'Voz 3', 'veterano', '920555555', 'j.costa@tuist.pt', '2000-12-10', '2019-09-01'),
('Luis Pinto', 'Luísão', 'Luis "Luísão" Pinto', 'Acordeão', 'Voz 1', 'veterano', '921666666', 'l.pinto@tuist.pt', '2000-09-15', '2019-09-01'),
('Manuel Lopes', 'Manel', 'Manuel "Manel" Lopes', 'Guitarra', 'Voz 3', 'anciao', '922777777', 'm.lopes@tuist.pt', '1999-10-01', '2018-09-01'),
('Carlos Freitas', 'Kalu', 'Carlos "Kalu" Freitas', 'Bandolim', 'Voz 2', 'anciao', '923888888', 'c.freitas@tuist.pt', '1998-07-12', '2017-09-01'),
('Hugo Faria', 'Faz', 'Hugo "Faz" Faria', 'Cavaquinho', 'Voz 1', 'anciao', '924999999', 'h.faria@tuist.pt', '1999-04-04', '2017-09-01'),
('Ricardo Cardoso', 'Cardas', 'Ricardo "Cardas" Cardoso', 'Pandeireta', 'Voz 3', 'veterano', '925000001', 'r.cardoso@tuist.pt', '2001-11-11', '2020-09-01'),
('Daniel Ferreira', 'Dani', 'Daniel "Dani" Ferreira', 'Acordeão', 'Voz 2', 'veterano', '926000002', 'd.ferreira@tuist.pt', '2001-02-22', '2020-09-01'),
('João Lemos', 'Lemão', 'João "Lemão" Lemos', 'Guitarra', 'Voz 3', 'caloiro', '927000003', 'j.lemos@tuist.pt', '2003-07-18', '2023-09-01'),
('Artur Simões', 'Tuca', 'Artur "Tuca" Simões', 'Bandolim', 'Voz 1', 'caloiro', '928000004', 'a.simoes@tuist.pt', '2002-12-25', '2023-09-01'),
('Filipe Antunes', 'Pipas', 'Filipe "Pipas" Antunes', 'Cavaquinho', 'Voz 2', 'caloiro', '929000005', 'f.antunes@tuist.pt', '2002-10-10', '2023-09-01'),
('Henrique Mendes', 'Rico', 'Henrique "Rico" Mendes', 'Acordeão', 'Voz 3', 'veterano', '930000006', 'h.mendes@tuist.pt', '2000-03-05', '2020-09-01'),
('Eduardo Silva', 'Duda', 'Eduardo "Duda" Silva', 'Pandeireta', 'Voz 1', 'anciao', '931000007', 'e.silva@tuist.pt', '1999-01-09', '2018-09-01');

-- Insert events
INSERT INTO events (name, description, location, type, start_timestamp, end_timestamp, all_day)
VALUES
('Festival de Tunas Universitárias', 'Encontro nacional de tunas.', 'Lisboa', 'festival', '2025-11-01 00:00:00', '2025-11-01 23:59:59', true),
('Serenata de Boas-Vindas', 'Receção aos novos estudantes.', 'Instituto Superior Técnico', 'interno', '2025-10-05 00:00:00', '2025-10-05 23:59:59', true),
('Jantar de Gala TUIST', 'Evento formal anual com convidados.', 'Palácio Baldaya', 'pago', '2025-12-15 00:00:00', '2025-12-15 23:59:59', true),
('Tuna Técnica', 'Workshop de instrumentos e canto.', 'Sala Multiusos IST', 'tecnico', '2025-09-30 00:00:00', '2025-09-30 23:59:59', true),
('Encontro Alumni', 'Reunião dos antigos membros.', 'Alumni Café', 'externo', '2026-01-10 00:00:00', '2026-01-10 23:59:59', true);

-- Insert answers
INSERT INTO answers (event_id, member_id, response, comment)
VALUES
(1, 1, 'yes', 'Ansioso pelo festival!'),
(1, 2, 'yes', ''),
(1, 3, 'no', 'Tenho exame'),
(1, 4, 'yes', ''),
(1, 5, 'yes', ''),
(1, 6, 'yes', ''),
(1, 7, 'yes', ''),
(1, 8, 'no', 'Estou de viagem'),
(2, 1, 'yes', ''),
(2, 3, 'yes', ''),
(2, 7, 'yes', ''),
(2, 11, 'yes', 'Já confirmei com a direção'),
(2, 13, 'yes', ''),
(3, 14, 'no', 'Não posso comparecer'),
(3, 15, 'yes', ''),
(3, 16, 'yes', ''),
(3, 17, 'epn', 'Depende do horário do trabalho'),
(3, 18, 'eps', ''),
(4, 6, 'yes', ''),
(4, 7, 'yes', ''),
(4, 8, 'yes', ''),
(4, 10, 'no', 'Aulas à mesma hora'),
(5, 1, 'yes', ''),
(5, 2, 'yes', ''),
(5, 3, 'yes', ''),
(5, 4, 'yes', ''),
(5, 5, 'yes', ''),
(5, 6, 'yes', ''),
(5, 7, 'yes', ''),
(5, 8, 'yes', ''),
(5, 9, 'yes', '');
