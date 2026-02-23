import React, { useEffect, useRef } from 'react'
import './index.scss';
import { ButtonComponent } from '../../../../components';
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from 'react-redux';
import { postPersonalInfo } from '../../../../services/slices/personalInfoSlice';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const HTML4 = () => {
    const canvasRef = useRef(null);
    const dispatch = useDispatch();
    const { candidateProfileData } = useSelector((state) => state.auth);
    const { response } = useSelector((state) => state?.personalInfo?.data);
    console.log("-----response-------", response);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const headers = {
            headers: { Authorization: `Bearer ${token}` },
        };
        dispatch(postPersonalInfo(headers));
    }, []);

    const handleDownload = async () => {
        const element = canvasRef.current;

        if (!element) return;

        // Capture the resume as an image
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL("image/png");

        // Create a PDF with A4 size
        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let yPosition = 0;

        pdf.addImage(imgData, "PNG", 0, yPosition, imgWidth, imgHeight);

        // If content overflows, add new pages
        let heightLeft = imgHeight;
        while (heightLeft > pageHeight) {
            yPosition -= pageHeight;
            pdf.addPage();
            pdf.addImage(imgData, "PNG", 0, yPosition, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        // Save the PDF
        pdf.save("resume.pdf");

    };

    return (
        <div>
            <div className='p-5 d-flex justify-content-end align-items-end'>
                <ButtonComponent name="DOWNLOAD RESUME" onClick={handleDownload} />
            </div>
            <div className='resume-template4' ref={canvasRef}>
                <article className="resume-wrapper text-center position-relative">
                    <div className="resume-wrapper-inner mx-auto text-left bg-white shadow-lg">
                        <header className="resume-header pt-4 pt-md-0">
                            <div className="media flex-column flex-md-row">
                                <a href="https://imgbb.com/"><img src="https://i.ibb.co/V9w0tqm/image.jpg" alt="image" border="0" width="220" height="220" /></a>
                                <img className="mr-3 img-fluid picture mx-auto" src="assets/images/фотощька.jpg" alt="" />
                                <div className="media-body p-4 d-flex flex-column flex-md-row mx-auto mx-lg-0">
                                    <div className="primary-info">
                                        <h1 className="name mt-0 mb-1 text-white text-uppercase text-uppercase">Стас Зверянов</h1>
                                        <div className="title mb-3">Редактор</div>
                                        <ul className="list-unstyled">
                                            <li className="mb-2"><a href="mailto:zveryanovstanis@gmail.com"><i className="far fa-envelope fa-fw mr-2" data-fa-transform="grow-3"></i>zveryanovstanis@gmail.com</a></li>
                                            <li><a><i className="fas fa-mobile-alt fa-fw mr-2" data-fa-transform="grow-6"></i>+7 925 383 46 24</a></li>
                                        </ul>
                                    </div>
                                    <div className="secondary-info ml-md-auto mt-2">
                                        <ul className="resume-social list-unstyled">
                                            <li className="mb-3"><a href="https://t-do.ru/shcok7"><span className="fa-container text-center mr-2"><i className="fab fa-telegram-plane fa-fw"></i></span>shcok7</a></li>
                                            <li className="mb-3"><a href="https://vk.com/id19720848"><span className="fa-container text-center mr-2"><i className="fab fa-vk fa-fw"></i></span>pspmaniys</a></li>
                                            <li className="mb-3"><a href="https://behance.net/twstrblg"><span className="fa-container text-center mr-2"><i className="fab fa-behance fa-fw"></i></span>twstrblg</a></li>
                                            <li><a href="https://psnprofiles.com/twisterblog"><span className="fa-container text-center mr-2"><i className="fab fa-playstation"></i></span>twisterblog</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </header>
                        <div className="resume-body p-5">
                            <section className="resume-section summary-section mb-5">
                                <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Я</h2>
                                <div className="resume-section-content">
                                    <p className="mb-0">Магистрант Visual Studies в НИУ ВШЭ, пишу и редактирую тексты. Занимаюсь академическими исследованиями видеоигр, веду про это <a href="http://t-do.ru/twisterblog" target="_blank">блог в Телеграме.</a> Езжу по России и миру, фотографирую в поездках. Фотографии выкладываю на Биханс.</p>
                                </div>
                            </section>
                            <div className="row">
                                <div className="col-lg-9">
                                    <section className="resume-section experience-section mb-5">
                                        <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Работаю</h2>
                                        <div className="resume-section-content">
                                            <div className="resume-timeline position-relative">
                                                <article className="resume-timeline-item position-relative pb-5">

                                                    <div className="resume-timeline-item-header mb-2">
                                                        <div className="d-flex flex-column flex-md-row">
                                                            <h3 className="resume-position-title font-weight-bold mb-1">Редактором</h3>
                                                            <div className="resume-company-name ml-auto">
                                                                ГК «Основа»</div>
                                                        </div>
                                                        <div className="resume-position-time">2018 — 2019</div>
                                                    </div>
                                                    <div className="resume-timeline-item-desc">
                                                        <p>Делаю всё, что связано с соцсетями и текстами. Пишу рассылки и посты. Верстаю лендинги, перевожу пресс-релизы, делаю спецпроекты.</p>
                                                        <ul>
                                                            <li><a href="https://vk.com/@russianimp-top-5-faktov-ob-internete-v-metro-vo-vremena-rossiiskoi-impe?ref=group_block" target="_blank">«Метро в Российской империи»</a></li>
                                                            <li><a href="https://vk.com/russianimp?w=wall-44693766_143639" target="_blank">Смешные дореволюционные журналы</a></li>
                                                            <li><a href="https://www.instagram.com/p/ByzmsdVopko/" target="_blank">Политические мемы</a></li>
                                                        </ul>
                                                    </div>

                                                </article>

                                                <article className="resume-timeline-item position-relative pb-5">

                                                    <div className="resume-timeline-item-header mb-2">
                                                        <div className="d-flex flex-column flex-md-row">
                                                            <h3 className="resume-position-title font-weight-bold mb-1">Копирайтером</h3>
                                                            <div className="resume-company-name ml-auto">Текстерра</div>
                                                        </div>
                                                        <div className="resume-position-time">2018 — 2019</div>
                                                    </div>
                                                    <div className="resume-timeline-item-desc">
                                                        <p>Написал много текстов, разобрался в куче тем. Теперь не боюсь SEO-ключей и делаю вэнити-серч на заказ.</p>
                                                        <ul>
                                                            <li><a href="https://docs.google.com/document/d/1iklxr2ouDfpWy2oLBvaYV86htCMz92rsEYtqV0JmDsU/edit" target="_blank">Как протезировать зубы</a></li>
                                                            <li><a href="https://docs.google.com/document/d/1aehTEK9_h4LxfCoUifVDXXIc8T3LOVgoZK6ITh_Fka4/edit" target="_blank">Зачем чистить кондиционеры</a></li>
                                                            <li><a href="https://docs.google.com/document/d/1apokmN9otgZ2iSTMzgwElkuRLKS_QKM5G4WvHbT2iCM/edit" target="_blank">Почему Москва растёт на Юго-Запад</a></li>
                                                        </ul>
                                                    </div>
                                                </article>
                                                <article className="resume-timeline-item position-relative pb-5">
                                                    <div className="resume-timeline-item-header mb-2">
                                                        <div className="d-flex flex-column flex-md-row">
                                                            <h3 className="resume-position-title font-weight-bold mb-1">Автором</h3>
                                                            <div className="resume-company-name ml-auto">Мамихлапинатана</div>
                                                        </div>
                                                        <div className="resume-position-time">2019</div>
                                                    </div>
                                                    <div className="resume-timeline-item-desc">
                                                        <p>Взял три интервью и написал на их основе текст в блог Mail.ru. </p>
                                                        <ul>
                                                            <li><a href="https://mcs.mail.ru/blog/ml-business/" target="_blank">Машинное обучение для торговли</a></li>
                                                        </ul>
                                                    </div>
                                                </article>
                                                <article className="resume-timeline-item position-relative">
                                                    <div className="resume-timeline-item-header mb-2">
                                                        <div className="d-flex flex-column flex-md-row">
                                                            <h3 className="resume-position-title font-weight-bold mb-1">СММ</h3>
                                                            <div className="resume-company-name ml-auto">Студенческие журналы</div>
                                                        </div>
                                                        <div className="resume-position-time">2015 — 2019</div>
                                                    </div>
                                                    <div className="resume-timeline-item-desc">
                                                        <p>Руководил Телеграм-каналом, учил стажёров писать смешные посты, рисовал картинки и вёл прямые репортажи в одном студмедиа. Писал подборки, обзоры и переводил материалы в университетский академический журнал в другом </p>
                                                        <ul>
                                                            <li><a href="https://thevyshka.ru/16885-zasedanie-studsoveta-niu-vshe-tragediya-pgas/" target="_blank">Репортаж с заседания Студсовета</a></li>
                                                            <li><a href="https://t-do.ru/thevyshka/2927" target="_blank">Инструкция к блокирующим оценкам</a></li>
                                                            <li><a href="https://doxajournal.ru/translations/accelerate" target="_blank">Перевод книги Марка Фишера </a></li>
                                                            <li><a href="https://thevyshka.ru/16885-zasedanie-studsoveta-niu-vshe-tragediya-pgas/" target="_blank">Рецензия на «Снежного человека»</a></li>
                                                            <li><a href="https://doxa.tilda.ws/texts/reviews/games_05_10_17" target="_blank">Дайджест видеоигр в сентябре 2018</a></li>
                                                        </ul>
                                                    </div>
                                                </article>
                                                <article className="resume-timeline-item position-relative pb-5">
                                                    <div className="resume-timeline-item-header mb-2">
                                                        <div className="d-flex flex-column flex-md-row">
                                                            <h3 className="resume-position-title font-weight-bold mb-1">И ещё раз автором</h3>
                                                            <div className="resume-company-name ml-auto">IGM</div>
                                                        </div>
                                                        <div className="resume-position-time">2018</div>
                                                    </div>
                                                    <div className="resume-timeline-item-desc">
                                                        <p>Сочинял подборки игр, описывал инфоповоды в игровой индустрии.</p>
                                                        <ul>
                                                            <li><a href="https://vk.com/@igm-igrovaya-impotenciya-top-samyh-unylyh-igr" target="_blank">Игровая импотенция</a></li>
                                                            <li><a href="https://vk.com/@igm-geforce-gaming-celebration-na-gamescom-2018" target="_blank">Обзор мероприятия GeForce</a></li>
                                                            <li><a href="https://vk.com/@igm-6-prichin-pochemu-my-vozvraschaemsya-v-igry" target="_blank">Исследование причин реиграбельности</a></li>
                                                        </ul>
                                                    </div>
                                                </article>
                                            </div>

                                        </div>
                                    </section>
                                </div>
                                <div className="col-lg-3">
                                    <section className="resume-section skills-section mb-5">
                                        <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Умею</h2>
                                        <div className="resume-section-content">
                                            <div className="resume-skill-item">
                                                <h4 className="resume-skills-cat font-weight-bold">В Адоуб</h4>
                                                <ul className="list-unstyled mb-4">
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Фотошоп</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '75%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Афтер эффектс</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '53%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Аудишн</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '77%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>

                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Иллюстратор</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '23%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Премьер</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '44%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="resume-skill-item">
                                                <h4 className="resume-skills-cat font-weight-bold">В другое</h4>
                                                <ul className="list-unstyled">
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">ХТМЛ/КСС</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '56%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Эксель</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '76%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Питон</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '35%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                    <li className="mb-2">
                                                        <div className="resume-skill-name">Аудасити</div>
                                                        <div className="progress resume-progress">
                                                            <div className="progress-bar theme-progress-bar-dark" role="progressbar" style={{ width: '82%' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="resume-skill-item">
                                                <h4 className="resume-skills-cat font-weight-bold">Не рабочее</h4>
                                                <ul className="list-inline">
                                                    <li className="list-inline-item"><span className="badge badge-light">Верховая езда</span></li>
                                                    <li className="list-inline-item"><span className="badge badge-light">Гитара</span></li>
                                                    <li className="list-inline-item"><span className="badge badge-light">Фортепиано</span></li>
                                                    <li className="list-inline-item"><span className="badge badge-light">Гребля</span></li>
                                                    <li className="list-inline-item"><span className="badge badge-light">Видеоигры</span></li>
                                                    <li className="list-inline-item"><span className="badge badge-light">Типографика</span></li>
                                                    <li className="list-inline-item"><span className="badge badge-light">Плавание</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </section>
                                    <section className="resume-section education-section mb-5">
                                        <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Знаю</h2>
                                        <div className="resume-section-content">
                                            <ul className="list-unstyled">
                                                <li className="mb-2">
                                                    <div className="resume-degree font-weight-bold">Философию</div>
                                                    <div className="resume-degree-org">Бакалавриат ВШЭ</div>
                                                    <div className="resume-degree-time">2015 — 2019</div>
                                                </li>
                                                <li>
                                                    <div className="resume-degree font-weight-bold">Культурологию</div>
                                                    <div className="resume-degree-org">Магистратура ВШЭ</div>
                                                    <div className="resume-degree-time">2019 — 2021</div>
                                                </li>
                                            </ul>
                                        </div>
                                    </section>
                                    <section className="resume-section reference-section mb-5">
                                        <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Хвалюсь</h2>
                                        <div className="resume-section-content">
                                            <ul className="list-unstyled resume-awards-list">
                                                <li className="mb-2 pl-4 position-relative">
                                                    <i className="resume-award-icon fas fa-trophy position-absolute" data-fa-transform="shrink-2"></i>
                                                    <div className="resume-award-name">Знаниями нейроэкономики</div>
                                                    <div className="resume-award-desc"><a href="https://www.coursera.org/account/accomplishments/verify/DPCCM39K7M8F" target="_blank">Подтверждёнными сертификатом</a></div>
                                                </li>
                                                <li className="mb-0 pl-4 position-relative">
                                                    <i className="resume-award-icon fas fa-trophy position-absolute" data-fa-transform="shrink-2"></i>
                                                    <div className="resume-award-name">Школой редакторов Бюро Горбунова</div>
                                                    <div className="resume-award-desc"><a href="https://bureau.ru/burosfera/stas-zveryanov" target="_blank">И кабинетом в Бюросфере</a></div>
                                                </li>
                                            </ul>
                                        </div>
                                    </section>
                                    <section className="resume-section language-section mb-5">
                                        <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Разговариваю на</h2>
                                        <div className="resume-section-content">
                                            <ul className="list-unstyled resume-lang-list">
                                                <li className="mb-2"><span className="resume-lang-name font-weight-bold">Русском</span> <small className="text-muted font-weight-normal">(Он ведь родной)</small></li>
                                                <li className="mb-2 align-middle"><span className="resume-lang-name font-weight-bold">Английском</span> <small className="text-muted font-weight-normal">(С1)</small></li>
                                                <li><span className="resume-lang-name font-weight-bold">Немецком</span> <small className="text-muted font-weight-normal">(В1)</small></li>
                                            </ul>
                                        </div>
                                    </section>
                                    <section className="resume-section interests-section mb-5">
                                        <h2 className="resume-section-title text-uppercase font-weight-bold pb-3 mb-3">Интересуюсь</h2>
                                        <div className="resume-section-content">
                                            <ul className="list-unstyled">
                                                <li className="mb-1">Видеоиграми</li>
                                                <li className="mb-1">Редактурой</li>
                                                <li className="mb-1">Дизайном</li>
                                            </ul>
                                        </div>
                                    </section>

                                </div>
                            </div>
                        </div>


                    </div>
                </article>
            </div>
        </div>

    )
}

export default HTML4